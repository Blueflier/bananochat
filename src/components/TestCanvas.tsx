import {useEffect, useRef, useState} from 'react';
import {Presenter, Vector2, PresenterInfo} from '@motion-canvas/core';

interface TestCanvasProps {
  project: any;
  onLog?: (message: string) => void;
}

export default function TestCanvas({project, onLog}: TestCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const presenterRef = useRef<Presenter | null>(null);
  const [currentSlide, setCurrentSlide] = useState<string>('');
  const [slideCount, setSlideCount] = useState(0);
  const [slides, setSlides] = useState<any[]>([]);
  const [info, setInfo] = useState<PresenterInfo | null>(null);

  const log = (message: string) => {
    console.log(`[TestCanvas] ${message}`);
    onLog?.(`[TestCanvas] ${message}`);
  };

  useEffect(() => {
    if (!containerRef.current) {
      log('Container ref not ready');
      return;
    }

    log('Initializing Presenter...');
    log(`Project: ${JSON.stringify({
      name: project.name,
      sceneCount: project.scenes?.length ?? 0,
    })}`);

    try {
      // Create presenter
      const presenter = new Presenter(project);
      presenterRef.current = presenter;
      log('Presenter created successfully');
      log(`Presenter state: ${JSON.stringify({
        stage: !!presenter.stage,
        onSlidesChanged: !!presenter.onSlidesChanged,
      })}`);

      // Mount canvas
      const canvas = presenter.stage.finalBuffer;
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.objectFit = 'contain';
      containerRef.current.appendChild(canvas);
      log('Canvas mounted to DOM');

      // Subscribe to slides changed
      const slidesUnsub = presenter.onSlidesChanged.subscribe(slidesData => {
        log(`🎬 Slides changed event: ${slidesData.length} slides`);
        setSlides(slidesData);
        setSlideCount(slidesData.length);
        slidesData.forEach((slide, idx) => {
          log(`  Slide ${idx}: ${slide.id} - ${slide.name}`);
        });
      });

      // Subscribe to playback recalculation
      const recalcUnsub = presenter.playback.onScenesRecalculated.subscribe(scenes => {
        log(`🔄 Scenes recalculated event: ${scenes.length} scenes`);
        log(`   Slides discovered: ${presenter.playback.slides.length}`);
      });

      // Subscribe to info changed
      presenter.onInfoChanged.subscribe(infoData => {
        log(`Info changed: index=${infoData.index}, count=${infoData.count}, currentSlideId=${infoData.currentSlideId ?? 'null'}`);
        setInfo(infoData);
        const slideName = infoData.currentSlideId ?? '';
        setCurrentSlide(slideName);
      });

      // Start presentation
      log('Starting presentation...');
      log(`Project scenes: ${project.scenes?.length ?? 'undefined'}`);
      if (project.scenes && project.scenes.length > 0) {
        log(`First scene name: ${project.scenes[0]?.name ?? 'unnamed'}`);
      }

      presenter.present({
        name: 'test-presentation',
        fps: 60,
        size: new Vector2(1920, 1080),
        resolutionScale: 1,
        colorSpace: 'srgb',
        background: '#cccccc', // Light gray to see if rendering works
        slide: null, // Let presenter choose first slide
      }).then(() => {
        log('Presentation completed');
      }).catch(error => {
        log(`Presentation error: ${error}`);
        console.error('Presentation error:', error);
      });
      log('Presentation started (async)');

      // Check playback state
      setTimeout(() => {
        log(`Checking state after 1 second...`);
        log(`Playback slides: ${presenter.playback?.slides?.length ?? 'no playback'}`);
        log(`Current info: count=${presenter.onInfoChanged.current.count}, index=${presenter.onInfoChanged.current.index}`);

        // Try to manually trigger recalculation
        try {
          log('Attempting manual recalculation...');
          presenter.playback.recalculate().then(() => {
            log(`✅ Recalculation complete - Slides: ${presenter.playback.slides.length}`);
            presenter.playback.slides.forEach((slide, idx) => {
              log(`   Slide ${idx}: ${slide.id} - ${slide.name}`);
            });
          }).catch(error => {
            log(`❌ Recalculation error: ${error}`);
            console.error('Recalculation error:', error);
          });
        } catch (error) {
          log(`❌ Sync recalculation error: ${error}`);
          console.error('Sync recalculation error:', error);
        }
      }, 1000);

    } catch (error) {
      log(`Error during initialization: ${error}`);
      console.error(error);
    }

    return () => {
      log('Cleanup function called (component unmounting)');
      if (presenterRef.current) {
        log('Aborting presenter...');
        presenterRef.current.abort();
        presenterRef.current = null;
      }
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [project]);

  const goToPrevSlide = () => {
    const presenter = presenterRef.current;
    if (!presenter || !info) return;

    const currentIndex = info.index ?? 0;
    if (currentIndex > 0) {
      const targetSlide = slides[currentIndex - 1];
      log(`Navigating to previous slide: ${targetSlide.id}`);
      presenter.requestSlide(targetSlide.id);
    }
  };

  const goToNextSlide = () => {
    const presenter = presenterRef.current;
    if (!presenter || !info) return;

    const currentIndex = info.index ?? 0;
    if (currentIndex < slides.length - 1) {
      const targetSlide = slides[currentIndex + 1];
      log(`Navigating to next slide: ${targetSlide.id}`);
      presenter.requestSlide(targetSlide.id);
    }
  };

  const goToSlide = (slideId: string) => {
    const presenter = presenterRef.current;
    if (!presenter) return;

    log(`Navigating to slide: ${slideId}`);
    presenter.requestSlide(slideId);
  };

  return (
    <div style={{display: 'flex', flexDirection: 'column', height: '100%'}}>
      {/* Controls */}
      <div style={{
        padding: '10px',
        background: '#1c1e26',
        borderBottom: '1px solid #2d3142',
        display: 'flex',
        gap: '10px',
        alignItems: 'center',
      }}>
        <button onClick={goToPrevSlide} disabled={!info || (info.index ?? 0) <= 0}>
          ← Prev
        </button>
        <button onClick={goToNextSlide} disabled={!info || (info.index ?? 0) >= slides.length - 1}>
          Next →
        </button>
        <span style={{color: '#fff', marginLeft: '20px'}}>
          Slide {(info?.index ?? 0) + 1} of {slideCount}: {currentSlide}
        </span>
      </div>

      {/* Canvas */}
      <div
        ref={containerRef}
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#010409',
        }}
      />

      {/* Slide List */}
      <div style={{
        padding: '10px',
        background: '#1c1e26',
        borderTop: '1px solid #2d3142',
        maxHeight: '150px',
        overflowY: 'auto',
      }}>
        <div style={{color: '#fff', marginBottom: '5px', fontWeight: 'bold'}}>
          All Slides:
        </div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '5px'}}>
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => goToSlide(slide.id)}
              style={{
                padding: '5px 10px',
                background: currentSlide === slide.id ? '#4a5568' : '#2d3142',
                color: '#fff',
                border: 'none',
                borderRadius: '3px',
                cursor: 'pointer',
                fontSize: '12px',
              }}
            >
              {idx + 1}: {slide.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
