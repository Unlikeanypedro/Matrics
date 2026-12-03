/**
 * GhostFibers — fundo animado estilo "fibras fantasmas".
 *
 * Canvas leve que desenha fibras orgânicas flutuando suavemente com brilho,
 * inspirado em https://reactbits.dev/backgrounds/ghost-fibers
 *
 * Usado apenas na tela de login. Não interfere em nenhuma funcionalidade.
 *
 * Props:
 *  - secondaryColor: cor das fibras em hex (padrão: "10b981")
 *  - glowColor: cor do brilho em hex (padrão: "10b981")
 *  - density: quantidade relativa de fibras (padrão: 1)
 *  - className: classes adicionais
 */
import { useEffect, useRef } from "react";

export default function GhostFibers({
  secondaryColor = "10b981",
  glowColor = "10b981",
  density = 1,
  className = "",
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    let width, height;
    let fibers = [];
    let animationId;

    const hexParaRgb = (hex) => {
      const resultado = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return resultado
        ? {
            r: parseInt(resultado[1], 16),
            g: parseInt(resultado[2], 16),
            b: parseInt(resultado[3], 16),
          }
        : { r: 16, g: 185, b: 129 }; // verde ghost fibers padrão
    };

    const corFibra = hexParaRgb(secondaryColor);
    const corBrilho = hexParaRgb(glowColor);

    const dpr = window.devicePixelRatio || 1;

    function redimensionar() {
      const ret = canvas.parentElement?.getBoundingClientRect();
      width = (ret?.width || window.innerWidth) * dpr;
      height = (ret?.height || window.innerHeight) * dpr;
      canvas.width = width;
      canvas.height = height;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    class Fibra {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * (width / dpr);
        this.y = Math.random() * (height / dpr);
        this.vx = (Math.random() - 0.5) * 0.4 * density;
        this.vy = (Math.random() - 0.5) * 0.4 * density;
        this.angulo = Math.random() * Math.PI * 2;
        this.velocidadeAngular = (Math.random() - 0.5) * 0.025;
        this.comprimento = 50 + Math.random() * 140;
        this.largura = 0.5 + Math.random() * 2;
        this.opacidade = 0.1 + Math.random() * 0.35;
        this.direcaoOpacidade = Math.random() > 0.5 ? 1 : -1;
        this.velocidadeOpacidade = 0.0015 + Math.random() * 0.0025;
        this.deslocamento = Math.random() * Math.PI * 2;
      }

      atualizar(tempo) {
        // Movimento linear suave com leve oscilação
        this.x += this.vx;
        this.y += this.vy + Math.sin(tempo * 0.001 + this.deslocamento) * 0.15;
        this.angulo += this.velocidadeAngular;

        // Rebola nas bordas
        if (this.x < -150 || this.x > (width / dpr) + 150) this.vx *= -1;
        if (this.y < -150 || this.y > (height / dpr) + 150) this.vy *= -1;

        // Pulsar opacidade
        this.opacidade += this.direcaoOpacidade * this.velocidadeOpacidade;
        if (this.opacidade <= 0.08) {
          this.opacidade = 0.08;
          this.direcaoOpacidade = 1;
        } else if (this.opacidade >= 0.5) {
          this.opacidade = 0.5;
          this.direcaoOpacidade = -1;
        }
      }

      desenhar() {
        const fimX = this.x + Math.cos(this.angulo) * this.comprimento;
        const fimY = this.y + Math.sin(this.angulo) * this.comprimento;

        // Gradiente linear ao longo da fibra
        const gradiente = ctx.createLinearGradient(this.x, this.y, fimX, fimY);
        const corTexto = `rgba(${corFibra.r}, ${corFibra.g}, ${corFibra.b}`;
        gradiente.addColorStop(0, `${corTexto}, 0)`);
        gradiente.addColorStop(0.45, `${corTexto}, ${this.opacidade * 0.6})`);
        gradiente.addColorStop(0.5, `${corTexto}, ${this.opacidade})`);
        gradiente.addColorStop(0.55, `${corTexto}, ${this.opacidade * 0.6})`);
        gradiente.addColorStop(1, `${corTexto}, 0)`);

        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(fimX, fimY);
        ctx.strokeStyle = gradiente;
        ctx.lineWidth = this.largura;
        ctx.lineCap = "round";
        ctx.stroke();

        // Brilho pontual no centro da fibra
        const meioX = (this.x + fimX) / 2;
        const meioY = (this.y + fimY) / 2;
        const brilho = ctx.createRadialGradient(meioX, meioY, 0, meioX, meioY, 8);
        const corBrilhoTexto = `rgba(${corBrilho.r}, ${corBrilho.g}, ${corBrilho.b}`;
        brilho.addColorStop(0, `${corBrilhoTexto}, ${this.opacidade * 1.8})`);
        brilho.addColorStop(1, `${corBrilhoTexto}, 0)`);
        ctx.fillStyle = brilho;
        ctx.beginPath();
        ctx.arc(meioX, meioY, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function criarFibras() {
      const area = (width / dpr) * (height / dpr);
      const quantidade = Math.max(18, Math.floor((area / 150000) * density * 1.5));
      fibers = [];
      for (let i = 0; i < quantidade; i++) {
        fibers.push(new Fibra());
      }
    }

    let tempoInicial = performance.now();

    function animar() {
      const agora = performance.now();
      const delta = agora - tempoInicial;
      tempoInicial = agora;

      // Limpa com um fundo escuro translúcido para criar efeito de rastro suave
      ctx.fillStyle = "rgba(5, 7, 6, 0.3)";
      ctx.fillRect(0, 0, width / dpr, height / dpr);

      fibers.forEach((fibra) => {
        fibra.atualizar(delta);
        fibra.desenhar();
      });

      animationId = requestAnimationFrame(animar);
    }

    redimensionar();
    criarFibras();
    animar();

    window.addEventListener("resize", redimensionar);
    window.addEventListener("resize", criarFibras);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", redimensionar);
      window.removeEventListener("resize", criarFibras);
    };
  }, [secondaryColor, glowColor, density]);

  return (
    <canvas
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
        display: "block",
      }}
      ref={canvasRef}
    />
  );
}
