   let highestZ = 1;

    class Paper {
      holdingpaper = false;

      prevmousex = 0;
      prevmousey = 0;

      mousex = 0;
      mousey = 0;

      velocityx = 0;
      velocityy = 0;

      currentpaperx = 0;
      currentpapery = 0;

      init(paper) {
        paper.addEventListener('mousedown', (e) => {
          this.holdingpaper = true;
          paper.style.zIndex = highestZ;
          highestZ += 1;

          this.prevmousex = e.clientX;
          this.prevmousey = e.clientY;
        });

        document.addEventListener('mousemove', (e) => {
          this.mousex = e.clientX;
          this.mousey = e.clientY;

          this.velocityx = this.mousex - this.prevmousex;
          this.velocityy = this.mousey - this.prevmousey;

          if (this.holdingpaper) {
            this.currentpaperx += this.velocityx;
            this.currentpapery += this.velocityy;

            this.prevmousex = this.mousex;
            this.prevmousey = this.mousey;

            paper.style.transform = `translate(${this.currentpaperx}px, ${this.currentpapery}px)`;
          }
        });

        window.addEventListener('mouseup', () => {
          this.holdingpaper = false;
        });
      }
    }

    const papers = Array.from(document.querySelectorAll('.paper'));
    papers.forEach(paperEl => {
      const p = new Paper();
      p.init(paperEl);
    });