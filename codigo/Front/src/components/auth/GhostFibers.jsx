/**
 * GhostFibers — fundo animado estilo "fibras fantasmas".
 *
 * Canvas leve que desenha linhas orgânicas flutuando suavemente, com brilho.
 * Usado apenas na página de login. Não interfere em nenhuma funcionalidade.
 *
 * Props:
 *  - secondaryColor: cor secundária em hex (ex.: "10b981")
 *  - glowColor: cor do brilho em hex (ex.: "10b981")
 *  - className: classes adicionais
 */
import { useEffect, useRef } from "react";

export default function GhostFibers({
  secondaryColor = "10b981",
  glowColor = "10b981",
  className = "",
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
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
        : { r: 16, g: 185, b: 129 }; // padrão verde-água
    };

    const corSecundaria = hexParaRgb(secondaryColor);
    const corBrilho = hexParaRgb(glowColor);

    function redimensionar() {
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    }

    class Fibra {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = (Math.random() - 0.5) * 0.35;
        this.angulo = Math.random() * Math.PI * 2;
        this.velocidadeAngular = (Math.random() - 0.5) * 0.02;
        this.comprimento = 40 + Math.random() * 120;
        this.largura = 0.4 + Math.random() * 1.6;
        this.opacidade = 0.15 + Math.random() * 0.35;
        this.direcaoOpacidade = Math.random() > 0.5 ? 1 : -1;
        this.velocidadeOpacidade = 0.001 + Math.random() * 0.002;
      }

      atualizar() {
        this.x += this.vx;
        this.y += this.vy;
        this.angulo += this.velocidadeAngular;

        // Rebola nas bordas
        if (this.x < -100 || this.x > width + 100) this.vx *= -1;
        if (this.y < -100 || this.y > height + 100) this.vy *= -1;

        // Pulsar opacidade
        this.opacidade += this.direcaoOpacidade * this.velocidadeOpacidade;
        if (this.opacidade <= 0.1) {
          this.opacidade = 0.1;
          this.direcaoOpacidade = 1;
        } else if (this.opacidade >= 0.45) {
          this.opacidade = 0.45;
          this.direcaoOpacidade = -1;
        }
      }

      desenhar() {
        const fimX = this.x + Math.cos(this.angulo) * this.comprimento;
        const fimY = this.y + Math.sin(this.angulo) * this.comprimento;

        const gradiente = ctx.createLinearGradient(
          this.x,
          this.y,
          fimX,
          fimY
        );
        const corTexto = `rgba(${corSecundaria.r}, ${corSecundaria.g}, ${corSecundaria.b}`;
        gradiente.addColorStop(0, `${corTexto}, 0)`);
        gradiente.addColorStop(0.5, `${corTexto}, ${this.opacidade})`);
        gradiente.addColorStop(1, `${corTexto}, 0)`);

        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(fimX, fimY);
        ctx.strokeStyle = gradiente;
        ctx.lineWidth = this.largura;
        ctx.lineCap = "round";
        ctx.globalAlpha = 1;
        ctx.stroke();

        // Brilho pontual no centro da fibra
        const meioX = (this.x + fimX) / 2;
        const meioY = (this.y + fimY) / 2;
        const brilho = ctx.createRadialGradient(meioX, meioY, 0, meioX, meioY, 6);
        const corBrilhoTexto = `rgba(${corBrilho.r}, ${corBrilho.g}, ${corBrilho.b}`;
        brilho.addColorStop(0, `${corBrilhoTexto}, ${this.opacidade * 1.5})`);
        brilho.addColorStop(1, `${corBrilhoTexto}, 0)`);
        ctx.fillStyle = brilho;
        ctx.beginPath();
        ctx.arc(meioX, meioY, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function criarFibras() {
      const quantidade = Math.floor((width * height) / 120000);
      fibers = [];
      for (let i = 0; i < Math.max(12, quantidade); i++) {
        fibers.push(new Fibra());
      }
    }

    function animar() {
      ctx.clearRect(0, 0, width, height);

      // Fundo escuro suave para as fibras se destacarem
      ctx.fillStyle = "rgba(6, 10, 24, 0.35)";
      ctx.fillRect(0, 0, width, height);

      fibers.forEach((fibra) => {
        fibra.atualizar();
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
  }, [secondaryColor, glowColor]);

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
