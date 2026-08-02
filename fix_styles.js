const fs = require('fs');
let css = fs.readFileSync('dist/styles.css', 'utf8');

css = css.replace('@media (max-width: 1200px) {\\n  .stats-grid { grid-template-columns: repeat(3, 1fr); gap: 1rem; }\\n}', '@media (max-width: 1200px) and (min-width: 1025px) {\\n  .stats-grid { grid-template-columns: repeat(3, 1fr); gap: 1rem; }\\n}');

css = css.replace(
\.topbar-tools-toggle {
  border: 1px solid var(--border-color);
  background: var(--bg-surface);
  border-radius: 8px;
  width: auto;
  padding: 0 1rem;
  height: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-primary);
  flex-shrink: 0;
  position: absolute;
  right: 1.5rem;
  top: 50%;
  transform: translateY(-50%);
  z-index: 56;
  box-shadow: var(--shadow-sm);
  transition: all 0.2s ease;
}\,
\.topbar-tools-toggle {
  border: 1px solid var(--border-color);
  background: var(--bg-surface);
  border-radius: 8px;
  width: auto;
  padding: 0 1rem;
  height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-primary);
  flex-shrink: 0;
  z-index: 56;
  box-shadow: var(--shadow-sm);
  transition: all 0.2s ease;
}\
);

css = css.replace(
\.topbar {
  height: 70px;
  min-height: 70px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 0 2rem;
  gap: 1.2rem;
  position: relative;
  z-index: 60;
  transition: background 0.3s ease, border-color 0.3s ease;
}\,
\.topbar {
  height: 70px;
  min-height: 70px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  gap: 1.2rem;
  position: relative;
  z-index: 60;
  transition: background 0.3s ease, border-color 0.3s ease;
}\
);

css = css.replace(
\.topbar-right {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-shrink: 0;
  margin-right: auto;
}\,
\.topbar-right {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-shrink: 0;
}\
);

css = css.replace(
\  .topbar-tools-toggle {
    right: 0.8rem;
    left: auto;
  }\,
\  .topbar-tools-toggle {
    padding: 0 0.6rem;
  }
  .topbar-tools-text {
    display: none !important;
  }\
);

fs.writeFileSync('dist/styles.css', css);
console.log('Fixed CSS');
