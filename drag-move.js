AFRAME.registerComponent('drag-move', {
  schema: {
    enabled: { default: true },
    factor: { default: 5 } // sensibilidad del movimiento
  },
  init: function () {
    const el = this.el;
    const sceneEl = el.sceneEl;

    sceneEl.addEventListener('onefingermove', (event) => {
      if (!this.data.enabled) return;

      const dx = event.detail.positionChange.x;
      const dy = event.detail.positionChange.y;

      const pos = el.getAttribute('position');

      // mover solo en X/Z (plano horizontal)
      el.setAttribute('position', {
        x: pos.x + dx * this.data.factor,
        y: pos.y,
        z: pos.z - dy * this.data.factor
      });
    });
  }
});
