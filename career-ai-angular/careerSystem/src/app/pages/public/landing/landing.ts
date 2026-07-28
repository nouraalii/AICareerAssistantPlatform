import { Component, AfterViewInit, ElementRef, ViewChild, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="landing-page" (mousemove)="onMouseMove($event)">
      
      <!-- Clean Minimal Navbar -->
      <nav class="minimal-navbar" #navbar>
        <div class="brand">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF5500" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <span class="brand-text">Career AI</span>
        </div>
        <div class="nav-links">
          <span class="nav-link">Home</span>
          <span class="nav-link">How it works</span>
          <span class="nav-link">Career growth</span>
          <span class="nav-link">Pricing</span>
        </div>
        <div class="nav-actions">
          <a routerLink="/auth/login" class="nav-signin">Sign in</a>
          <a routerLink="/auth/register" class="btn-primary">Get my career plan →</a>
        </div>
      </nav>

      <!-- Hero Section -->
      <section class="hero-section">
        
        <div class="hero-tag" #tag>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
          <span>AI-resilient career strategy</span>
        </div>

        <h1 class="hero-headline" #headline>
          AI is changing careers <br/> don't guess next.
        </h1>
        
        <p class="hero-subline" #subline>
          Find out if your job is at risk—and exactly what to pivot to.
        </p>

        <div class="cta-container" #ctaGroup>
          <a routerLink="/auth/register" class="btn-primary">Get my career plan →</a>
          <a routerLink="/auth/register" class="btn-secondary">See a sample output</a>
        </div>

        <!-- Trust Indicators -->
        <div class="trust-indicators" #trust>
          <span class="trust-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34D399" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            62% AI exposure for business analysts
          </span>
          <span class="trust-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34D399" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            Top career pivot: AI Product ($115K - $150K)
          </span>
        </div>

        <!-- Bento Box Visual Cluster -->
        <div class="bento-container" #bentoContainer>
          <!-- Behind the cards gradient -->
          <div class="bento-bg-gradient" #bgGradient></div>
          
          <div class="bento-card card-small" #cardSmall>
            <div class="bento-header">
              <span class="stat-title">16.2%</span>
              <span class="stat-badge">+24%</span>
            </div>
            <div class="bento-row">
              <div class="bento-icon bg-green"></div>
              <div class="bento-text">
                <div class="bt-main">Added to cart</div>
                <div class="bt-sub">2,420 sessions</div>
              </div>
              <div class="bt-val">10.5%</div>
            </div>
            <div class="bento-row">
              <div class="bento-icon bg-purple"></div>
              <div class="bento-text">
                <div class="bt-main">Reached checkout</div>
                <div class="bt-sub">1,850 sessions</div>
              </div>
              <div class="bt-val">12.2%</div>
            </div>
            <div class="bento-row">
              <div class="bento-icon bg-orange"></div>
              <div class="bento-text">
                <div class="bt-main">Sessions converted</div>
                <div class="bt-sub">1,120 sessions</div>
              </div>
              <div class="bt-val">10.5%</div>
            </div>
          </div>

          <div class="bento-card card-photo" #cardPhoto>
            <!-- Simulated photo layout -->
            <div class="photo-overlay"></div>
          </div>

          <div class="bento-card card-chart" #cardChart>
            <div class="chart-header">
              <div class="ch-tab active">Role Match</div>
              <div class="ch-tab">Insights</div>
            </div>
            <div class="chart-title">Strategic Confidence</div>
            <div class="chart-bars">
              <div class="bar-row"><span class="lbl">Q1</span><div class="bar w-80"></div></div>
              <div class="bar-row"><span class="lbl">Q2</span><div class="bar w-60"></div></div>
              <div class="bar-row"><span class="lbl">Q3</span><div class="bar w-90"></div></div>
              <div class="bar-row"><span class="lbl">Q4</span><div class="bar w-40"></div></div>
            </div>
            <div class="chart-footer">
              <div class="cf-col">
                <span class="cf-val">87</span><span class="cf-lbl">Score</span>
              </div>
              <div class="cf-col">
                <span class="cf-val">6.8</span><span class="cf-lbl">Growth</span>
              </div>
              <div class="cf-col">
                <span class="cf-val">Low</span><span class="cf-lbl">Risk</span>
              </div>
            </div>
          </div>

        </div>

      </section>

      <!-- Trusted By Section -->
      <section class="trusted-section">
        <p>Trusted by professionals from</p>
        <div class="logos">
          <span class="logo">Google</span>
          <span class="logo">Meta</span>
          <span class="logo">Stripe</span>
          <span class="logo">Linear</span>
          <span class="logo">Vercel</span>
        </div>
      </section>

      <!-- How it Works / Features Section -->
      <section class="features-section">
        <div class="features-header">
          <h2>Your career, decoded.</h2>
          <p>Three steps to transform your raw experience into a targeted, actionable career roadmap.</p>
        </div>
        
        <div class="features-grid">
          
          <div class="feature-card">
            <div class="fc-icon bg-orange">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF5500" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
            </div>
            <h3>1. Upload Your Resume</h3>
            <p>Drag and drop your CV or paste your LinkedIn data. Our AI instantly parses your entire professional history and skills.</p>
          </div>

          <div class="feature-card">
            <div class="fc-icon bg-blue">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            </div>
            <h3>2. Instant AI Analysis</h3>
            <p>Get a brutally honest gap analysis against your target role. See exactly what skills you're missing to get hired.</p>
          </div>

          <div class="feature-card">
            <div class="fc-icon bg-green">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
            </div>
            <h3>3. Generate Roadmap</h3>
            <p>Receive a month-by-month learning plan with curated resources, tailored specifically to bridge your exact skill gaps.</p>
          </div>

        </div>
      </section>

      <!-- Final CTA Section -->
      <section class="final-cta-section">
        <div class="cta-box">
          <h2>Stop guessing. Start growing.</h2>
          <p>Join thousands of professionals pivoting into their dream roles with precision.</p>
          <div class="cta-actions">
            <a routerLink="/auth/register" class="btn-primary btn-large">Analyze My Resume Now</a>
            <p class="guarantee">100% Free • No credit card required</p>
          </div>
        </div>
      </section>

      <!-- Simple Footer -->
      <footer class="site-footer">
        <div class="footer-content">
          <div class="brand">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF5500" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            <span class="brand-text">Career AI</span>
          </div>
          <div class="footer-links">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Contact</span>
          </div>
        </div>
      </footer>

    </div>
  `,
  styles: [`
    /* ── Base ── */
    :host {
      display: block;
      min-height: 100vh;
      background-color: #FAFAFA;
      color: #111;
      overflow-x: hidden;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    .landing-page {
      position: relative;
      min-height: 100vh;
      overflow: hidden;
    }

    /* ── Navbar ── */
    .minimal-navbar {
      position: absolute;
      top: 0; left: 0; right: 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem 3rem;
      z-index: 100;
      opacity: 0; /* GSAP Reveal */
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .brand-text {
      font-weight: 700;
      font-size: 1.25rem;
      letter-spacing: -0.03em;
    }

    .nav-links {
      display: flex;
      gap: 2rem;
    }
    .nav-link {
      color: #666;
      font-size: 0.9rem;
      font-weight: 500;
      cursor: pointer;
      transition: color 0.2s ease;
    }
    .nav-link:hover { color: #111; }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }
    .nav-signin {
      color: #111;
      font-weight: 600;
      font-size: 0.95rem;
      text-decoration: none;
    }
    
    .btn-primary {
      background: #FF5500;
      color: #fff;
      padding: 0.6rem 1.25rem;
      border-radius: 0.5rem;
      font-size: 0.9rem;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 1px solid #E64D00;
      box-shadow: 0 4px 10px rgba(255, 85, 0, 0.2);
    }
    .btn-primary:hover {
      background: #E64D00;
      transform: translateY(-1px);
    }

    .btn-secondary {
      background: #fff;
      color: #111;
      padding: 0.6rem 1.25rem;
      border-radius: 0.5rem;
      font-size: 0.9rem;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s;
      border: 1px solid #E5E7EB;
      box-shadow: 0 1px 2px rgba(0,0,0,0.05);
    }
    .btn-secondary:hover {
      border-color: #D1D5DB;
      background: #F9FAFB;
    }

    /* ── Hero Section ── */
    .hero-section {
      position: relative;
      z-index: 10;
      padding: 8rem 2rem 2rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }

    .hero-tag {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      background: #FFF;
      border: 1px solid #E5E7EB;
      padding: 0.4rem 0.8rem;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 600;
      color: #555;
      margin-bottom: 1.5rem;
      opacity: 0;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
    }

    .hero-headline {
      font-size: clamp(3rem, 6vw, 4.5rem);
      font-weight: 800;
      line-height: 1.1;
      letter-spacing: -0.04em;
      margin-bottom: 1rem;
      opacity: 0;
    }

    .hero-subline {
      font-size: clamp(1rem, 2vw, 1.1rem);
      color: #666;
      max-width: 600px;
      margin: 0 auto 2rem;
      line-height: 1.5;
      opacity: 0;
    }

    .cta-container {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 2rem;
      opacity: 0;
    }

    .trust-indicators {
      display: flex;
      align-items: center;
      gap: 2rem;
      margin-bottom: 4rem;
      opacity: 0;
    }
    .trust-item {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 0.85rem;
      font-weight: 500;
      color: #555;
    }

    /* ── Bento Box Layout ── */
    .bento-container {
      position: relative;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 1.5rem;
      max-width: 1000px;
      width: 100%;
      opacity: 0;
    }

    /* Orange ambient glow behind cards */
    .bento-bg-gradient {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 110%;
      height: 110%;
      background: linear-gradient(135deg, rgba(255, 85, 0, 0.15) 0%, rgba(255, 200, 100, 0.15) 100%);
      filter: blur(40px);
      z-index: 0;
      border-radius: 2rem;
    }

    .bento-card {
      position: relative;
      background: #FFF;
      border: 1px solid rgba(0,0,0,0.05);
      border-radius: 1rem;
      padding: 1.5rem;
      box-shadow: 0 10px 30px -10px rgba(0,0,0,0.08);
      z-index: 1;
      text-align: left;
    }

    /* Card 1 details */
    .bento-header { display: flex; align-items: baseline; gap: 0.5rem; margin-bottom: 1.5rem; }
    .stat-title { font-size: 1.75rem; font-weight: 700; }
    .stat-badge { background: #ECFDF5; color: #10B981; padding: 2px 6px; border-radius: 4px; font-size: 0.75rem; font-weight: 600; }
    
    .bento-row { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem; }
    .bento-icon { width: 32px; height: 32px; border-radius: 8px; }
    .bg-green { background: #D1FAE5; }
    .bg-purple { background: #EDE9FE; }
    .bg-orange { background: #FFEDD5; }
    .bento-text { flex: 1; }
    .bt-main { font-size: 0.85rem; font-weight: 600; }
    .bt-sub { font-size: 0.75rem; color: #888; }
    .bt-val { font-size: 0.85rem; font-weight: 600; }

    /* Card 2 details (Photo mockup) */
    .card-photo {
      background: url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400') center/cover;
    }
    .photo-overlay {
      position: absolute;
      bottom: 0; left: 0; right: 0; height: 40%;
      background: linear-gradient(to top, rgba(0,0,0,0.5), transparent);
      border-radius: 0 0 1rem 1rem;
    }

    /* Card 3 details */
    .chart-header { display: flex; border-bottom: 1px solid #EEE; margin-bottom: 1rem; }
    .ch-tab { font-size: 0.75rem; font-weight: 600; padding: 0.5rem 1rem; color: #888; cursor: pointer; }
    .ch-tab.active { color: #FF5500; border-bottom: 2px solid #FF5500; }
    
    .chart-title { font-size: 0.85rem; font-weight: 600; margin-bottom: 1rem; }
    .chart-bars { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1.5rem; }
    .bar-row { display: flex; align-items: center; gap: 0.5rem; }
    .lbl { font-size: 0.7rem; color: #888; width: 1.5rem; }
    .bar { height: 6px; background: #E0E7FF; border-radius: 4px; }
    .w-80 { width: 80%; background: #4F46E5; }
    .w-60 { width: 60%; background: #4F46E5; }
    .w-90 { width: 90%; background: #4F46E5; }
    .w-40 { width: 40%; background: #E0E7FF; }

    .chart-footer { display: flex; justify-content: space-between; border-top: 1px solid #EEE; padding-top: 1rem; }
    .cf-col { display: flex; flex-direction: column; align-items: flex-start; }
    .cf-val { font-size: 1rem; font-weight: 700; }
    .cf-lbl { font-size: 0.7rem; color: #888; }

    /* ── Trusted Section ── */
    .trusted-section {
      text-align: center;
      padding: 4rem 2rem;
    }
    .trusted-section p {
      font-size: 0.85rem;
      font-weight: 500;
      color: #888;
      margin-bottom: 1.5rem;
    }
    .logos {
      display: flex;
      justify-content: center;
      gap: 3rem;
      flex-wrap: wrap;
    }
    .logo {
      font-size: 1.25rem;
      font-weight: 700;
      color: #CCC;
      letter-spacing: -0.02em;
    }

    /* ── Features Section ── */
    .features-section {
      padding: 8rem 2rem;
      max-width: 1200px;
      margin: 0 auto;
      text-align: center;
    }
    .features-header { margin-bottom: 4rem; }
    .features-header h2 { font-size: 2.5rem; font-weight: 800; letter-spacing: -0.03em; margin-bottom: 1rem; color: #111; }
    .features-header p { font-size: 1.1rem; color: #666; max-width: 600px; margin: 0 auto; }

    .features-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
    .feature-card { background: #FFF; border-radius: 1rem; padding: 2rem; text-align: left; border: 1px solid rgba(0,0,0,0.05); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); transition: transform 0.2s; }
    .feature-card:hover { transform: translateY(-4px); box-shadow: 0 10px 15px -3px rgba(0,0,0,0.05); }
    
    .fc-icon { width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem; }
    .bg-orange { background: #FFF5F0; } .bg-blue { background: #EFF6FF; } .bg-green { background: #ECFDF5; }
    
    .feature-card h3 { font-size: 1.25rem; font-weight: 700; margin-bottom: 0.75rem; color: #111; }
    .feature-card p { font-size: 0.95rem; color: #666; line-height: 1.6; }

    /* ── Final CTA ── */
    .final-cta-section { padding: 4rem 2rem 8rem; display: flex; justify-content: center; }
    .cta-box { background: #111; color: #FFF; border-radius: 2rem; padding: 5rem 3rem; text-align: center; max-width: 1000px; width: 100%; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1); }
    .cta-box h2 { font-size: 3rem; font-weight: 800; letter-spacing: -0.03em; margin-bottom: 1rem; }
    .cta-box p { font-size: 1.1rem; color: #9CA3AF; margin-bottom: 2.5rem; }
    .btn-large { font-size: 1.1rem; padding: 1rem 2rem; }
    .guarantee { font-size: 0.85rem !important; color: #6B7280 !important; margin-top: 1rem !important; margin-bottom: 0 !important; font-weight: 500; }

    /* ── Footer ── */
    .site-footer { border-top: 1px solid #E5E7EB; padding: 2rem; background: #FFF; }
    .footer-content { max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; }
    .footer-links { display: flex; gap: 1.5rem; font-size: 0.85rem; color: #666; font-weight: 500; }
    .footer-links span { cursor: pointer; transition: color 0.2s; }
    .footer-links span:hover { color: #111; }

    @media (max-width: 900px) {
      .bento-container { grid-template-columns: 1fr; }
      .card-photo { min-height: 250px; }
      .nav-links { display: none; }
      .features-grid { grid-template-columns: 1fr; }
      .cta-box { padding: 3rem 1.5rem; }
      .cta-box h2 { font-size: 2rem; }
      .footer-content { flex-direction: column; gap: 1.5rem; }
    }
  `]
})
export class LandingComponent implements AfterViewInit, OnDestroy {
  @ViewChild('navbar') navbar!: ElementRef;
  @ViewChild('tag') tag!: ElementRef;
  @ViewChild('headline') headline!: ElementRef;
  @ViewChild('subline') subline!: ElementRef;
  @ViewChild('ctaGroup') ctaGroup!: ElementRef;
  @ViewChild('trust') trust!: ElementRef;
  @ViewChild('bentoContainer') bentoContainer!: ElementRef;
  @ViewChild('cardSmall') cardSmall!: ElementRef;
  @ViewChild('cardPhoto') cardPhoto!: ElementRef;
  @ViewChild('cardChart') cardChart!: ElementRef;
  @ViewChild('bgGradient') bgGradient!: ElementRef;

  private isBrowser: boolean;
  private reduceMotion: boolean = false;
  private ctx!: gsap.Context;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit() {
    if (!this.isBrowser) return;

    this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Use GSAP context for easy cleanup
    this.ctx = gsap.context(() => {
      
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Clean, bright reveals
      tl.to(this.navbar.nativeElement, { opacity: 1, duration: 1 })
        
        .fromTo(this.tag.nativeElement, 
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6 }, 
          "-=0.5"
        )

        .fromTo(this.headline.nativeElement, 
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 }, 
          "-=0.4"
        )
        
        .fromTo(this.subline.nativeElement, 
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.8 }, 
          "-=0.6"
        )
        
        .fromTo(this.ctaGroup.nativeElement,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.6"
        )

        .fromTo(this.trust.nativeElement,
          { opacity: 0 },
          { opacity: 1, duration: 0.8 },
          "-=0.4"
        )

        .fromTo(this.bentoContainer.nativeElement,
          { opacity: 0, y: 40, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'power4.out' },
          "-=0.6"
        );

      // Continuous Floating Animations
      if (!this.reduceMotion && window.innerWidth > 900 && this.bgGradient && this.cardSmall) {
        
        // Pulse and rotate the background gradient
        gsap.to(this.bgGradient.nativeElement, { 
          scale: 1.05, rotation: 5, duration: 4, yoyo: true, repeat: -1, ease: 'sine.inOut' 
        });

        // Gently bob the cards
        gsap.to(this.cardSmall.nativeElement, { y: '-=10', duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 0 });
        gsap.to(this.cardPhoto.nativeElement, { y: '+=12', duration: 3.5, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 0.5 });
        gsap.to(this.cardChart.nativeElement, { y: '-=15', duration: 4, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1 });
      }
    });
  }

  // 3D Mouse Parallax Effect
  onMouseMove(event: MouseEvent) {
    if (!this.isBrowser || this.reduceMotion || window.innerWidth <= 900 || !this.bgGradient) return;

    // Calculate mouse position relative to center of screen (-1 to 1)
    const x = (event.clientX / window.innerWidth - 0.5) * 2;
    const y = (event.clientY / window.innerHeight - 0.5) * 2;

    const tiltX = -y * 10; 
    const tiltY = x * 10;  

    // Apply 3D tilt and slight translation to the cards
    gsap.to(this.cardSmall.nativeElement, { 
      x: x * 15, y: y * 15, rotationX: tiltX, rotationY: tiltY, 
      duration: 1, ease: 'power2.out', transformPerspective: 1000 
    });
    
    gsap.to(this.cardPhoto.nativeElement, { 
      x: x * -10, y: y * -10, rotationX: tiltX * 0.8, rotationY: tiltY * 0.8, 
      duration: 1, ease: 'power2.out', transformPerspective: 1000 
    });
    
    gsap.to(this.cardChart.nativeElement, { 
      x: x * 20, y: y * 10, rotationX: tiltX * 1.2, rotationY: tiltY * 1.2, 
      duration: 1, ease: 'power2.out', transformPerspective: 1000 
    });
    
    // Shift the background glow opposite to the mouse
    gsap.to(this.bgGradient.nativeElement, { 
      x: x * -30, y: y * -30, 
      duration: 1.5, ease: 'power2.out' 
    });
  }

  ngOnDestroy() {
    if (this.ctx) {
      this.ctx.revert();
    }
  }
}
