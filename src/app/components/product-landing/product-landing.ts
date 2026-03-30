import { AfterViewInit, Component, DestroyRef, effect, ElementRef, inject, Injector, signal, ViewChild } from '@angular/core';
import * as THREE from 'three';
@Component({
  selector: 'app-product-landing',
  imports: [],
  templateUrl: './product-landing.html',
  styleUrl: './product-landing.css',
})
export class ProductLanding implements AfterViewInit {
  private readonly injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);
  private cube!: THREE.Mesh;
  @ViewChild('canvas', { static: true })
  // this is where it connects our convas to HTML
  // which says to html <canvas> link it 
  canvasRef!: ElementRef<HTMLCanvasElement>;

  @ViewChild('content', { static: true })
  contentRef!: ElementRef<HTMLDivElement>;

  /**
   * Scene,Camera, Rederer --> Basic Elements to Set up the Stage
   * Canvas on screen → WebGLRenderer
   * Texture in memory → WebGLRenderTarget
   */
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;


  // Angular Signal → source of truth for 3D rotation
  rotationY = signal(0);

  /**
   * Canvas does not exist in constructor
   * Canvas does not exist in ngOnInit
   * Canvas ✅ exists only after view init
   */
  ngAfterViewInit(): void {
    this.initThree();
    effect(() => {
      const y = this.rotationY();          // ✅ always read signal so effect tracks it

      if (!this.cube || !this.renderer) return;
      this.camera.position.z = 3 - y * 0.05;
      this.cube.rotation.y = y;
      this.renderer.render(this.scene, this.camera);
    }, { injector: this.injector });

    this.contentRef.nativeElement.addEventListener(
      'scroll',
      this.onScroll,
      { passive: true }
    );

    this.destroyRef.onDestroy(() => {
      this.contentRef.nativeElement.removeEventListener(
        'scroll',
        this.onScroll
      );
    });



  }

  onScroll = () => {

    const container = this.contentRef.nativeElement;
    console.log(container.scrollTop);
    const scrollTop = container.scrollTop;
    const maxScroll = container.scrollHeight - container.clientHeight;

    const progress = scrollTop / maxScroll; // 0 → 1

    this.rotationY.set(progress * Math.PI * 2);
  };

  private initThree() {
    /**Scene = a 3D container
      Everything you want to see (objects, lights, camera target) lives inside this box
      Think of it as an empty stage */
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      75,
      this.canvasRef.nativeElement.clientWidth /
      this.canvasRef.nativeElement.clientHeight,
      0.1,
      1000
    );
    this.camera.position.z = 3;
    //WebGLRenderer = the painter . It draws the scene onto your <canvas>
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvasRef.nativeElement,
      antialias: true,
    });

    this.renderer.setSize(
      this.canvasRef.nativeElement.clientWidth,
      this.canvasRef.nativeElement.clientHeight
    )


    const geometry = new THREE.BoxGeometry(1, 1, 1);
    // materials mean appearance
    const material = new THREE.MeshNormalMaterial();

    //Geometry + material = Mesh
    //Mesh Added to Scene = Visible Object

    this.cube = new THREE.Mesh(geometry, material);
    this.scene.add(this.cube);

    this.cube.rotation.y = this.rotationY();

    this.renderer.render(this.scene, this.camera);
    // geometry means shape
  }


}
