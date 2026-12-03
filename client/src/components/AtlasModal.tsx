import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  X,
  MapPin,
  Compass,
  BookOpen,
  Layers,
  Sparkles,
  Navigation,
  Route as RouteIcon,
  Info,
  ChevronDown,
  ChevronUp,
  Map as MapIcon,
} from 'lucide-react';
import type { BiblicalLocation, BiblicalRoute, ThematicAtlasPoint } from '../types';

interface AtlasModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectVerseReference?: (refStr: string) => void;
  initialPoint?: ThematicAtlasPoint | null;
}

export const AtlasModal: React.FC<AtlasModalProps> = ({
  isOpen,
  onClose,
  onSelectVerseReference,
  initialPoint,
}) => {
  const [locations, setLocations] = useState<BiblicalLocation[]>([]);
  const [routes, setRoutes] = useState<BiblicalRoute[]>([]);
  const [selectedEra, setSelectedEra] = useState<string>('Todas');
  const [selectedLocation, setSelectedLocation] = useState<BiblicalLocation | null>(null);
  const [selectedRoute, setSelectedRoute] = useState<BiblicalRoute | null>(null);
  const [showRoutes, setShowRoutes] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isMobileSheetMinimized, setIsMobileSheetMinimized] = useState<boolean>(false);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<number, L.Marker>>(new Map());
  const polylinesRef = useRef<L.Polyline[]>([]);
  const routeStopMarkersRef = useRef<L.Marker[]>([]);

  // Carregar locais bíblicos do backend
  useEffect(() => {
    if (!isOpen) return;

    setIsLoading(true);
    setIsMobileSheetMinimized(false);
    Promise.all([
      fetch('/api/atlas/locations').then((res) => (res.ok ? res.json() : [])),
      fetch('/api/atlas/routes').then((res) => (res.ok ? res.json() : [])),
    ])
      .then(([locData, routeData]: [BiblicalLocation[], BiblicalRoute[]]) => {
        let mergedLocations = [...locData];

        if (initialPoint) {
          setSelectedEra('Todas');
          setSelectedRoute(null);
          const match = mergedLocations.find(
            (l) => l.name.toLowerCase() === initialPoint.name.toLowerCase()
          );
          if (match) {
            setSelectedLocation(match);
          } else {
            const syntheticLoc: BiblicalLocation = {
              id: -1,
              name: initialPoint.name,
              ancient_name: initialPoint.ancient_name || null,
              latitude: initialPoint.lat,
              longitude: initialPoint.lng,
              era: initialPoint.era || 'Êxodo',
              description: initialPoint.description,
              key_verses: initialPoint.key_verses || [],
            };
            mergedLocations = [syntheticLoc, ...mergedLocations];
            setSelectedLocation(syntheticLoc);
          }
        } else if (mergedLocations.length > 0 && !selectedLocation && !selectedRoute) {
          setSelectedLocation(mergedLocations[0]);
        }

        setLocations(mergedLocations);
        setRoutes(routeData);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error('Erro ao carregar dados do atlas:', err);
        setIsLoading(false);
      });
  }, [isOpen, initialPoint]);

  // Inicializar e configurar o Leaflet com cleanup completo e invalidateSize garantido
  useEffect(() => {
    if (!isOpen || !mapContainerRef.current) return;

    // Se existir instância anterior presa a DOM antigo, limpa antes de recriar
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Centro inicial ampliado para o Mediterrâneo / Oriente Próximo
    const map = L.map(mapContainerRef.current, {
      center: [32.5, 35.2],
      zoom: 6,
      minZoom: 3,
      maxZoom: 18,
      zoomControl: false,
    });

    L.control.zoom({ position: 'topright' }).addTo(map);

    // Camada pública Esri/ArcGIS (alta qualidade topográfica e sem bloqueio 403)
    L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      {
        attribution:
          'Tiles &copy; Esri &mdash; Source: Esri, DeLorme, NAVTEQ, USGS, Intermap, iPC, NRCAN, TomTom',
        maxZoom: 18,
      }
    ).addTo(map);

    mapInstanceRef.current = map;

    // Forçar cálculo de dimensões do container logo após a montagem (evita mapa cinzento no mobile)
    const timer1 = setTimeout(() => {
      map.invalidateSize();
    }, 100);
    const timer2 = setTimeout(() => {
      map.invalidateSize();
    }, 300);
    const timer3 = setTimeout(() => {
      map.invalidateSize();
    }, 600);

    // Observar redimensionamento do container com ResizeObserver
    let resizeObserver: ResizeObserver | null = null;
    if (mapContainerRef.current && window.ResizeObserver) {
      resizeObserver = new ResizeObserver(() => {
        map.invalidateSize();
      });
      resizeObserver.observe(mapContainerRef.current);
    }

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      markersRef.current.clear();
      polylinesRef.current = [];
      routeStopMarkersRef.current = [];
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [isOpen]);

  // Recalcular o tamanho do mapa sempre que o Bottom Sheet mobile for recolhido ou expandido
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    const t1 = setTimeout(() => map.invalidateSize(), 100);
    const t2 = setTimeout(() => map.invalidateSize(), 320);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [isMobileSheetMinimized]);

  // Atualizar marcadores de locais bíblicos no mapa
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !isOpen) return;

    // Remover marcadores anteriores
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current.clear();

    const filtered = locations.filter((loc) =>
      selectedEra === 'Todas' ? true : loc.era.toLowerCase() === selectedEra.toLowerCase()
    );

    filtered.forEach((loc) => {
      const isSelected = selectedLocation?.id === loc.id;

      // Ícone estilizado com brasão dourado sagrado
      const customIcon = L.divIcon({
        className: 'custom-biblical-marker',
        html: `
          <div style="
            background: ${isSelected ? 'linear-gradient(135deg, #f5deb3, #d4af37)' : 'linear-gradient(135deg, #182234, #0d1117)'};
            color: ${isSelected ? '#07090e' : '#d4af37'};
            border: 2px solid #d4af37;
            box-shadow: ${isSelected ? '0 0 20px rgba(212, 175, 55, 0.8)' : '0 2px 8px rgba(0,0,0,0.6)'};
            width: 32px;
            height: 32px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.2s ease;
          ">
            🏛️
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const marker = L.marker([loc.latitude, loc.longitude], { icon: customIcon }).addTo(map);

      marker.on('click', () => {
        setSelectedRoute(null);
        setSelectedLocation(loc);
        setIsMobileSheetMinimized(false);
        map.flyTo([loc.latitude, loc.longitude], 8, { duration: 1.2 });
      });

      markersRef.current.set(loc.id, marker);
    });

    // Se houver um selecionado e nenhuma rota selecionada, focar nele
    if (selectedLocation && !selectedRoute) {
      const t = setTimeout(() => {
        map.invalidateSize();
        map.flyTo([selectedLocation.latitude, selectedLocation.longitude], 8, { duration: 1.0 });
      }, 120);
      return () => clearTimeout(t);
    }
  }, [locations, selectedEra, selectedLocation?.id, selectedRoute, isOpen]);

  // Atualizar traçados de rotas (Polyline) e paradas no mapa
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !isOpen) return;

    // Remover polylines anteriores
    polylinesRef.current.forEach((pl) => pl.remove());
    polylinesRef.current = [];

    // Remover marcadores de paradas anteriores
    routeStopMarkersRef.current.forEach((mk) => mk.remove());
    routeStopMarkersRef.current = [];

    if (!showRoutes) return;

    const filteredRoutes = routes.filter((r) =>
      selectedEra === 'Todas' ? true : r.era.toLowerCase() === selectedEra.toLowerCase()
    );

    filteredRoutes.forEach((route) => {
      const isSelected = selectedRoute?.id === route.id;
      const latLngs: L.LatLngTuple[] = route.coordinates.map((c) => [c[0], c[1]] as L.LatLngTuple);

      if (latLngs.length === 0) return;

      const polyline = L.polyline(latLngs, {
        color: route.color || '#eab308',
        weight: isSelected ? 5 : 3,
        opacity: isSelected ? 0.95 : 0.8,
        dashArray: '6, 8',
      }).addTo(map);

      // Tooltip informativo na rota
      polyline.bindTooltip(
        `<div style="font-weight: bold; font-family: serif; color: ${route.color || '#eab308'}; font-size: 13px;">
          ${route.title}
        </div>
        <div style="font-size: 11px; color: #cbd5e1;">${route.biblical_character} • ${route.era}</div>`,
        { sticky: true, opacity: 0.95 }
      );

      polyline.on('click', () => {
        setSelectedLocation(null);
        setSelectedRoute(route);
        setIsMobileSheetMinimized(false);
        try {
          const bounds = polyline.getBounds();
          map.fitBounds(bounds, { padding: [40, 40], maxZoom: 8, duration: 1.2 });
        } catch {
          // fallback suave
        }
      });

      polylinesRef.current.push(polyline);

      // Se a rota estiver selecionada, renderizar pontos/paradas no traçado
      if (isSelected && route.stops && route.stops.length > 0) {
        route.stops.forEach((stop) => {
          const stopIcon = L.divIcon({
            className: 'custom-stop-marker',
            html: `
              <div style="
                background: ${route.color || '#eab308'};
                color: #020617;
                width: 22px;
                height: 22px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 11px;
                font-weight: 800;
                border: 2px solid #ffffff;
                box-shadow: 0 0 10px ${route.color || '#eab308'};
              ">
                ${stop.order}
              </div>
            `,
            iconSize: [22, 22],
            iconAnchor: [11, 11],
          });

          const stopMarker = L.marker([stop.lat, stop.lng], { icon: stopIcon }).addTo(map);
          stopMarker.bindTooltip(
            `<strong style="color: ${route.color || '#eab308'};">${stop.order}. ${stop.name}</strong>`,
            { direction: 'top', offset: [0, -10] }
          );
          routeStopMarkersRef.current.push(stopMarker);
        });
      }
    });

    // Se houver uma rota selecionada, ajustar zoom aos seus bounds
    if (selectedRoute) {
      const routeCoordinates = selectedRoute.coordinates.map((c) => [c[0], c[1]] as L.LatLngTuple);
      if (routeCoordinates.length > 0) {
        try {
          const bounds = L.latLngBounds(routeCoordinates);
          map.fitBounds(bounds, { padding: [50, 50], maxZoom: 8, duration: 1.2 });
        } catch {
          // ignore
        }
      }
    }
  }, [routes, showRoutes, selectedEra, selectedRoute?.id, isOpen]);

  if (!isOpen) return null;

  const filteredLocations = locations.filter((loc) =>
    selectedEra === 'Todas' ? true : loc.era.toLowerCase() === selectedEra.toLowerCase()
  );

  const filteredRoutes = routes.filter((r) =>
    selectedEra === 'Todas' ? true : r.era.toLowerCase() === selectedEra.toLowerCase()
  );

  const eras = ['Todas', 'Patriarcas', 'Êxodo', 'Ministério de Jesus', 'Igreja Primitiva'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 md:p-6 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-6xl h-dvh sm:h-[92vh] sm:max-h-[840px] bg-slate-900 sm:border border-amber-500/30 sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col text-slate-100">
        
        {/* Header Superior da Modal */}
        <div className="px-4 sm:px-8 py-3 sm:py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/90 shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-sm shrink-0">
              <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="font-serif-bible text-lg sm:text-2xl font-bold text-white tracking-tight truncate">
                  Atlas Geográfico Bíblico
                </h2>
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 shrink-0">
                  <Sparkles className="w-3 h-3" /> Arqueologia & Teologia
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-400 truncate">
                Explore sítios sagrados, rotas patriarcais, o Êxodo e viagens apostólicas
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            title="Fechar Atlas"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Barra de Filtros e Controles */}
        <div className="px-4 sm:px-8 py-2 bg-slate-950/60 border-b border-slate-800 flex items-center justify-between gap-2 shrink-0 overflow-x-auto no-scrollbar">
          {/* Filtro de Épocas */}
          <div className="flex items-center gap-1.5 sm:gap-2 py-0.5 shrink-0">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider hidden sm:flex items-center gap-1.5 mr-1 shrink-0">
              <Layers className="w-3.5 h-3.5 text-amber-400" /> Época:
            </span>
            {eras.map((era) => (
              <button
                key={era}
                onClick={() => {
                  setSelectedEra(era);
                }}
                className={`px-2.5 sm:px-3 py-1 rounded-xl text-[11px] sm:text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  selectedEra === era
                    ? 'bg-amber-500 text-slate-950 shadow-sm font-bold'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {era}
              </button>
            ))}
          </div>

          {/* Toggle de Exibição de Rotas Bíblicas */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setShowRoutes(!showRoutes)}
              className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl text-[11px] sm:text-xs font-medium border transition-all cursor-pointer shadow-xs whitespace-nowrap ${
                showRoutes
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 hover:bg-amber-500/30'
                  : 'bg-slate-800/60 text-slate-400 border-slate-700/60 hover:text-slate-200'
              }`}
              title="Alternar exibição de jornadas e rotas bíblicas no mapa"
            >
              <RouteIcon className="w-3.5 h-3.5" />
              <span className="hidden xs:inline sm:inline">Rotas</span>
              <span
                className={`w-2 h-2 rounded-full transition-colors ${
                  showRoutes ? 'bg-amber-400 shadow-[0_0_8px_#f59e0b]' : 'bg-slate-600'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Conteúdo Principal: Vista Dividida Mobile (Mapa no Topo + Bottom Sheet Recolhível) e Lado a Lado no Desktop */}
        <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden relative">
          
          {/* Camada 1: Contentor do Mapa Interativo com altura explícita garantida no mobile */}
          <div
            className={`w-full md:flex-1 relative bg-slate-950 transition-all duration-300 ${
              isMobileSheetMinimized
                ? 'flex-1 min-h-[70vh] md:h-full'
                : 'h-[45vh] min-h-[250px] shrink-0 md:h-full md:flex-1'
            }`}
          >
            <div ref={mapContainerRef} className="absolute inset-0 w-full h-full z-10" />

            {/* Indicador de carregamento sutil */}
            {isLoading && (
              <div className="absolute inset-0 z-20 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center text-xs text-amber-300 font-medium">
                Carregando coordenadas do Atlas...
              </div>
            )}

            {/* Overlay sutil de bússola */}
            <div className="absolute bottom-3 left-3 z-20 pointer-events-none bg-slate-900/85 backdrop-blur-md px-2.5 py-1 rounded-xl border border-slate-700/60 text-[10px] sm:text-[11px] text-slate-300 flex items-center gap-1.5 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Oriente Próximo & Mediterrâneo</span>
            </div>

            {/* Aviso flutuante se houver rota selecionada */}
            {selectedRoute && (
              <div className="absolute top-3 left-3 right-14 sm:right-auto z-20 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-amber-500/40 text-[11px] sm:text-xs text-white flex items-center justify-between sm:justify-start gap-2 shadow-xl animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center gap-1.5 truncate">
                  <Navigation className="w-3.5 h-3.5 text-amber-400 animate-bounce shrink-0" />
                  <span className="truncate">
                    Rota: <strong className="text-amber-300">{selectedRoute.title}</strong>
                  </span>
                </div>
                <button
                  onClick={() => setSelectedRoute(null)}
                  className="text-slate-400 hover:text-white p-0.5 rounded cursor-pointer shrink-0"
                  title="Limpar seleção de rota"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Camada 2: Painel de Detalhes e Rotas (Bottom Sheet recolhível no Mobile / Coluna Lateral no Desktop) */}
          <div
            className={`w-full md:w-[420px] lg:w-[460px] flex flex-col bg-slate-900/98 border-t md:border-t-0 md:border-l border-slate-800 transition-all duration-300 z-20 ${
              isMobileSheetMinimized
                ? 'h-auto shrink-0 md:h-full'
                : 'flex-1 max-h-[48vh] md:max-h-none md:h-full min-h-0'
            }`}
          >
            {/* Cabeçalho de Controle do Bottom Sheet (Exclusivo Mobile < md) */}
            <div className="md:hidden px-4 py-2.5 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsMobileSheetMinimized((prev) => !prev)}
                className="flex items-center gap-2 text-left min-w-0 flex-1 cursor-pointer"
              >
                <div className="w-1.5 h-6 rounded-full bg-amber-500 shrink-0" />
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
                    {selectedRoute
                      ? `Rota • ${selectedRoute.era}`
                      : selectedLocation
                      ? `Local • ${selectedLocation.era}`
                      : 'Explorador do Atlas'}
                  </span>
                  <span className="text-xs font-bold text-white truncate block">
                    {selectedRoute
                      ? selectedRoute.title
                      : selectedLocation
                      ? selectedLocation.name
                      : 'Sítios Arqueológicos & Rotas'}
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setIsMobileSheetMinimized((prev) => !prev)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-xs font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
                title={isMobileSheetMinimized ? 'Expandir painel de detalhes' : 'Recolher painel para ver o mapa'}
              >
                {isMobileSheetMinimized ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    <span>Ver Detalhes</span>
                  </>
                ) : (
                  <>
                    <MapIcon className="w-3.5 h-3.5" />
                    <span>Ver Mapa</span>
                    <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

            {/* Corpo Rolável do Painel (Oculto no mobile quando recolhido, sempre visível no desktop) */}
            <div
              className={`${
                isMobileSheetMinimized ? 'hidden md:flex' : 'flex'
              } flex-1 flex-col min-h-0 overflow-y-auto md:overflow-hidden custom-scrollbar`}
            >
              {/* 1. No Mobile, mostramos primeiro o Detalhe Ativo (Narrativa & Significado) ou na ordem natural no Desktop */}
              {/* Bloco de Rotas Rápidas (se ativadas) */}
              {showRoutes && filteredRoutes.length > 0 && (
                <div className="order-2 md:order-1 p-3.5 bg-slate-950/40 border-b border-slate-800 shrink-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400/90 flex items-center gap-1.5 mb-2">
                    <RouteIcon className="w-3.5 h-3.5" /> Rotas & Viagens Registradas ({filteredRoutes.length})
                  </span>
                  <div className="space-y-1.5 md:max-h-32 md:overflow-y-auto custom-scrollbar">
                    {filteredRoutes.map((route) => {
                      const isCurrentRoute = selectedRoute?.id === route.id;
                      return (
                        <button
                          key={`route-${route.id}`}
                          onClick={() => {
                            setSelectedLocation(null);
                            setSelectedRoute(route);
                          }}
                          className={`w-full text-left p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                            isCurrentRoute
                              ? 'bg-amber-500/15 border-amber-500/60 text-white shadow-xs'
                              : 'bg-slate-800/40 border-slate-700/50 hover:bg-slate-800 text-slate-300'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: route.color || '#eab308' }}
                            />
                            <div className="truncate">
                              <span className="text-xs font-semibold block truncate">
                                {route.title}
                              </span>
                              <span className="text-[10px] text-slate-400">
                                {route.biblical_character} • {route.era}
                              </span>
                            </div>
                          </div>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700/60 shrink-0">
                            {route.coordinates.length} pts
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Lista de Sítios Arqueológicos & Locais */}
              <div className="order-3 md:order-2 p-3.5 border-b border-slate-800 md:max-h-40 md:overflow-y-auto space-y-1.5 custom-scrollbar shrink-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Sítios Arqueológicos & Locais ({filteredLocations.length})
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {filteredLocations.map((loc) => {
                    const isCurrent = selectedLocation?.id === loc.id;
                    return (
                      <button
                        key={loc.id}
                        onClick={() => {
                          setSelectedRoute(null);
                          setSelectedLocation(loc);
                          mapInstanceRef.current?.flyTo([loc.latitude, loc.longitude], 8, {
                            duration: 1.2,
                          });
                        }}
                        className={`text-left p-2 rounded-xl border transition-all cursor-pointer flex flex-col gap-0.5 ${
                          isCurrent
                            ? 'bg-amber-500/15 border-amber-500/60 text-white shadow-xs'
                            : 'bg-slate-800/40 border-slate-700/50 hover:bg-slate-800 text-slate-300'
                        }`}
                      >
                        <span className="font-semibold text-xs truncate flex items-center gap-1.5">
                          <MapPin
                            className={`w-3 h-3 shrink-0 ${
                              isCurrent ? 'text-amber-400' : 'text-slate-500'
                            }`}
                          />
                          <span className="truncate">{loc.name}</span>
                        </span>
                        <span className="text-[10px] text-slate-400 truncate pl-4">
                          {loc.era}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Painel de Detalhes Exegéticos (Local ou Rota) — Aparece em 1º lugar no Mobile para leitura imediata */}
              <div className="order-1 md:order-3 md:flex-1 p-4 sm:p-5 border-b md:border-b-0 border-slate-800 md:overflow-y-auto space-y-4 custom-scrollbar">
                {/* VISUALIZAÇÃO DE ROTA SELECIONADA */}
                {selectedRoute ? (
                  <div className="space-y-4 animate-in fade-in duration-200">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-md border"
                          style={{
                            backgroundColor: `${selectedRoute.color || '#eab308'}20`,
                            color: selectedRoute.color || '#eab308',
                            borderColor: `${selectedRoute.color || '#eab308'}50`,
                          }}
                        >
                          {selectedRoute.era}
                        </span>
                        <span className="text-[11px] font-medium text-slate-400 bg-slate-800 px-2.5 py-0.5 rounded-lg border border-slate-700 flex items-center gap-1">
                          <Navigation className="w-3 h-3 text-amber-400" />
                          {selectedRoute.biblical_character}
                        </span>
                      </div>

                      <h3 className="font-serif-bible text-xl sm:text-2xl font-bold text-white mt-2">
                        {selectedRoute.title}
                      </h3>
                    </div>

                    {/* Narrativa da Rota */}
                    <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60 text-xs sm:text-sm text-slate-300 leading-relaxed space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                        <Info className="w-3.5 h-3.5" /> Narrativa & Significado Bíblico
                      </span>
                      <p>{selectedRoute.description}</p>
                    </div>

                    {/* Paradas Principais da Rota */}
                    {selectedRoute.stops && selectedRoute.stops.length > 0 && (
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                          <RouteIcon className="w-3.5 h-3.5 text-amber-400" /> Paradas e Marcos Principais ({selectedRoute.stops.length})
                        </span>
                        <div className="space-y-1.5">
                          {selectedRoute.stops.map((stop) => (
                            <div
                              key={stop.order}
                              className="p-2 rounded-xl bg-slate-800/30 border border-slate-700/40 flex items-center justify-between text-xs hover:border-slate-600 transition-colors"
                            >
                              <div className="flex items-center gap-2.5">
                                <span
                                  className="w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] text-slate-950 shrink-0"
                                  style={{ backgroundColor: selectedRoute.color || '#eab308' }}
                                >
                                  {stop.order}
                                </span>
                                <span className="font-medium text-slate-200">{stop.name}</span>
                              </div>
                              <button
                                onClick={() => {
                                  mapInstanceRef.current?.flyTo([stop.lat, stop.lng], 9, {
                                    duration: 1.0,
                                  });
                                }}
                                className="text-[10px] text-amber-400 hover:text-amber-300 px-2 py-0.5 rounded bg-slate-800 border border-slate-700 hover:border-amber-500/40 cursor-pointer transition-all"
                              >
                                Focar
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : selectedLocation ? (
                  /* VISUALIZAÇÃO DE LOCAL SELECIONADO */
                  <div className="space-y-4 animate-in fade-in duration-200">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          {selectedLocation.era}
                        </span>
                        <h3 className="font-serif-bible text-xl sm:text-2xl font-bold text-white mt-1.5">
                          {selectedLocation.name}
                        </h3>
                        {selectedLocation.ancient_name && (
                          <p className="text-xs text-amber-400/90 font-serif font-medium mt-0.5">
                            {selectedLocation.ancient_name}
                          </p>
                        )}
                      </div>

                      <div className="text-right text-[11px] font-mono text-slate-400 bg-slate-800/60 px-2 py-1 rounded-lg border border-slate-700 shrink-0">
                        {selectedLocation.latitude.toFixed(4)}°, {selectedLocation.longitude.toFixed(4)}°
                      </div>
                    </div>

                    {/* Descrição Arqueológica e Histórica */}
                    <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60 text-xs sm:text-sm text-slate-300 leading-relaxed space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
                        Contexto Arqueológico & Bíblico
                      </span>
                      <p>{selectedLocation.description}</p>
                    </div>

                    {/* Versículos-Chave */}
                    {selectedLocation.key_verses && selectedLocation.key_verses.length > 0 && (
                      <div className="mt-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-amber-400" /> Versículos-Chave Relacionados
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {selectedLocation.key_verses.map((vRef, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                if (onSelectVerseReference) {
                                  onSelectVerseReference(vRef);
                                  onClose();
                                }
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-200 text-xs font-semibold border border-slate-700 transition-all cursor-pointer group"
                              title={`Ir para ${vRef}`}
                            >
                              <span>{vRef}</span>
                              <span className="text-[10px] text-amber-400 group-hover:text-slate-950 transition-colors">
                                ➔
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8 text-slate-500">
                    <MapPin className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    <p className="text-sm">
                      Selecione um ponto ou rota no mapa para ver a exegese geográfica.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
