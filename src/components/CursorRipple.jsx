import { useEffect, useRef } from "react";

const CursorRipple = () => {
  const canvasRef = useRef(null);
  const ripplesRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationRef = useRef(null);
  const lastMoveTimeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    
    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Ripple class
    class Ripple {
      constructor(x, y, isAmbient = false) {
        this.x = x;
        this.y = y;
        this.radius = 0;
        this.maxRadius = isAmbient ? 200 : 120;
        this.speed = isAmbient ? 2.5 : 3.5;
        this.opacity = isAmbient ? 0.3 : 0.5;
        this.fadeSpeed = isAmbient ? 0.008 : 0.012;
        this.isAmbient = isAmbient;
      }

      update() {
        this.radius += this.speed;
        this.opacity -= this.fadeSpeed;
        return this.opacity > 0 && this.radius < this.maxRadius;
      }

      draw(ctx) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        
        // Create gradient for glow effect
        const gradient = ctx.createRadialGradient(
          this.x, this.y, this.radius * 0.5,
          this.x, this.y, this.radius
        );
        
        if (this.isAmbient) {
          gradient.addColorStop(0, `rgba(99, 102, 241, ${this.opacity * 0.2})`);
          gradient.addColorStop(0.5, `rgba(139, 92, 246, ${this.opacity * 0.3})`);
          gradient.addColorStop(1, `rgba(167, 139, 250, ${this.opacity * 0.5})`);
        } else {
          gradient.addColorStop(0, `rgba(139, 92, 246, ${this.opacity * 0.4})`);
          gradient.addColorStop(0.5, `rgba(167, 139, 250, ${this.opacity * 0.6})`);
          gradient.addColorStop(1, `rgba(196, 181, 253, ${this.opacity})`);
        }
        
        ctx.strokeStyle = gradient;
        ctx.lineWidth = this.isAmbient ? 2 : 3;
        ctx.stroke();
        
        // Inner glow
        if (!this.isAmbient) {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.radius * 0.7, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(216, 180, 254, ${this.opacity * 0.4})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        
        ctx.restore();
      }
    }

    // Create ambient ripples at random positions
    const createAmbientRipple = () => {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      ripplesRef.current.push(new Ripple(x, y, true));
    };

    // Create ambient ripples periodically
    const ambientInterval = setInterval(() => {
      // Create 2-3 ambient ripples at once for troubled water effect
      const count = Math.floor(Math.random() * 2) + 2;
      for (let i = 0; i < count; i++) {
        createAmbientRipple();
      }
    }, 800);

    // Mouse move handler - creates ripples along the path
    const handleMouseMove = (e) => {
      const currentTime = Date.now();
      mouseRef.current = { x: e.clientX, y: e.clientY };
      
      // Create ripple on every mouse move (throttled by animation frame)
      if (currentTime - lastMoveTimeRef.current > 30) {
        ripplesRef.current.push(new Ripple(e.clientX, e.clientY, false));
        lastMoveTimeRef.current = currentTime;
      }
      
      // Limit ripples array size
      if (ripplesRef.current.length > 40) {
        ripplesRef.current.shift();
      }
    };

    // Animation loop
    const animate = () => {
      // Create a trail effect instead of clearing completely
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw ripples
      ripplesRef.current = ripplesRef.current.filter((ripple) => {
        const isAlive = ripple.update();
        if (isAlive) {
          ripple.draw(ctx);
        }
        return isAlive;
      });
      
      animationRef.current = requestAnimationFrame(animate);
    };

    // Initial ambient ripples
    for (let i = 0; i < 5; i++) {
      createAmbientRipple();
    }

    window.addEventListener("mousemove", handleMouseMove);
    animate();

    // Cleanup
    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(ambientInterval);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[999]"
      style={{ mixBlendMode: "screen" }}
    />
  );
};

export default CursorRipple;
