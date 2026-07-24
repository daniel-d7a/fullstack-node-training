(function () {
  // 1. Inject PrismJS styles
  const prismTheme = document.createElement('link');
  prismTheme.rel = 'stylesheet';
  prismTheme.href = 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism-tomorrow.min.css';
  document.head.appendChild(prismTheme);

  const prismLineNumCss = document.createElement('link');
  prismLineNumCss.rel = 'stylesheet';
  prismLineNumCss.href = 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/plugins/line-numbers/prism-line-numbers.min.css';
  document.head.appendChild(prismLineNumCss);

  // 2. Inject helper stylesheet
  const helperCss = document.createElement('link');
  helperCss.rel = 'stylesheet';
  helperCss.href = '../assets/lesson-helper.css';
  document.head.appendChild(helperCss);

  // 3. Inject PrismJS scripts
  const prismJs = document.createElement('script');
  prismJs.src = 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/prism.min.js';
  prismJs.onload = () => {
    const lineNumJs = document.createElement('script');
    lineNumJs.src = 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/plugins/line-numbers/prism-line-numbers.min.js';
    lineNumJs.onload = () => {
      // Execute UI layout transformation first
      setupCourseLayout();
      initializeCodeBlocks();
    };
    document.body.appendChild(lineNumJs);
  };
  document.body.appendChild(prismJs);

  const lessons = [
    { file: '0001-html-css-bootstrap-js-basics.html', name: 'Day 1: HTML & CSS Basics' },
    { file: '0002-javascript-refresher.html', name: 'Day 2: JS Refresher' },
    { file: '0003-express-and-in-memory-auth.html', name: 'Day 3: Express & In-Memory Auth' },
    { file: '0004-sqlite-database-integration.html', name: 'Day 4: SQL & SQLite3' },
    { file: '0005-vanilla-js-spa-architecture.html', name: 'Day 5: Flux & Page Architecture' },
    { file: '0006-auth-integration-and-capstone.html', name: 'Day 6: Cookie Auth & Capstone' },
    { file: '0007-deployment-and-demos.html', name: 'Day 7: Deploy & Demos' }
  ];

  function setupCourseLayout() {
    // Locate target original content node
    const originalContainer = document.querySelector('.container');
    if (!originalContainer) return;

    // Detect current filename
    const currentPath = window.location.pathname;
    const currentFile = currentPath.substring(currentPath.lastIndexOf('/') + 1);

    // Create 3-column layout structure wrapper
    const layoutWrapper = document.createElement('div');
    layoutWrapper.className = 'container-fluid px-lg-5';

    const row = document.createElement('div');
    row.className = 'row g-4';
    layoutWrapper.appendChild(row);

    // --- Column 1: Left Sidebar ---
    const leftCol = document.createElement('div');
    leftCol.className = 'col-lg-3 col-xl-2 d-none d-lg-block';
    
    const leftNav = document.createElement('div');
    leftNav.className = 'sidebar-nav';
    leftNav.innerHTML = `
      <div class="sidebar-title">Course Lessons</div>
      <ul class="sidebar-list">
        <li class="sidebar-item">
          <a href="../index.html" title="Go to Home">🏠 Home</a>
        </li>
        <hr class="my-2">
        ${lessons.map(lesson => `
          <li class="sidebar-item ${currentFile === lesson.file ? 'active' : ''}">
            <a href="${lesson.file}" title="${lesson.name}">${lesson.name}</a>
          </li>
        `).join('')}
      </ul>
    `;
    leftCol.appendChild(leftNav);
    row.appendChild(leftCol);

    // --- Column 2: Main Content ---
    const centerCol = document.createElement('div');
    centerCol.className = 'col-12 col-lg-7 col-xl-8';
    
    // Reparent all nodes from original container to center column
    const contentCard = document.createElement('div');
    contentCard.className = 'bg-white p-4 p-md-5 rounded shadow-sm';
    while (originalContainer.firstChild) {
      contentCard.appendChild(originalContainer.firstChild);
    }
    centerCol.appendChild(contentCard);
    row.appendChild(centerCol);

    // --- Column 3: Right Sidebar (TOC) ---
    const rightCol = document.createElement('div');
    rightCol.className = 'col-lg-2 d-none d-lg-block';
    
    const rightNav = document.createElement('div');
    rightNav.className = 'toc-sidebar';
    rightNav.innerHTML = `<div class="sidebar-title">On This Page</div>`;
    
    const tocList = document.createElement('ul');
    tocList.className = 'sidebar-list';
    
    // Scan content for section titles to generate jump links
    const headers = contentCard.querySelectorAll('.section-title');
    headers.forEach((header, index) => {
      // Slugify and assign ID if not set
      if (!header.id) {
        header.id = 'section-' + (index + 1);
      }
      
      const tocItem = document.createElement('li');
      tocItem.className = 'toc-item';
      
      // Clean up the text name (e.g. trim "1. ")
      const cleanText = header.textContent.replace(/^\d+\.\s*/, '');
      
      tocItem.innerHTML = `<a href="#${header.id}">${cleanText}</a>`;
      tocList.appendChild(tocItem);
    });

    rightNav.appendChild(tocList);
    rightCol.appendChild(rightNav);
    row.appendChild(rightCol);

    // Replace original container with layout wrapper in body
    originalContainer.parentNode.replaceChild(layoutWrapper, originalContainer);
  }

  function initializeCodeBlocks() {
    const codeBlocks = document.querySelectorAll('pre');
    codeBlocks.forEach(pre => {
      // Add line numbers class for Prism plugin styling
      pre.classList.add('line-numbers');

      const codeElement = pre.querySelector('code');
      if (!codeElement) return;

      // Assign syntax class names based on content patterns if not explicitly set
      if (!codeElement.className.includes('language-')) {
        const text = codeElement.textContent.trim();
        if (text.includes('const ') || text.includes('let ') || text.includes('function ') || text.includes('import ') || text.includes('require(') || text.includes('=>')) {
          codeElement.classList.add('language-javascript');
        } else if (text.startsWith('<html') || text.startsWith('<!DOCTYPE') || text.includes('</html') || text.includes('</div>') || text.includes('</form>') || text.includes('</button>')) {
          codeElement.classList.add('language-html');
        } else if (text.startsWith('#') || text.startsWith('npm') || text.startsWith('node')) {
          codeElement.classList.add('language-bash');
        } else if (text.includes('{') && text.includes(':') && (text.includes('margin') || text.includes('color') || text.includes('padding'))) {
          codeElement.classList.add('language-css');
        } else {
          codeElement.classList.add('language-javascript'); // fallback
        }
      }

      // Wrap in code-wrapper container for copy button layout positioning
      const wrapper = document.createElement('div');
      wrapper.className = 'code-wrapper';
      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.appendChild(pre);

      // Create copy button
      const copyBtn = document.createElement('button');
      copyBtn.className = 'copy-btn';
      copyBtn.textContent = 'Copy';
      wrapper.appendChild(copyBtn);

      copyBtn.addEventListener('click', () => {
        const codeText = codeElement.textContent;
        navigator.clipboard.writeText(codeText).then(() => {
          copyBtn.textContent = 'Copied!';
          copyBtn.classList.add('copied');
          setTimeout(() => {
            copyBtn.textContent = 'Copy';
            copyBtn.classList.remove('copied');
          }, 2000);
        }).catch(err => {
          console.error('Could not copy code:', err);
        });
      });
    });

    // Request Prism highlighting refresh
    if (typeof Prism !== 'undefined') {
      Prism.highlightAll();
    }
  }
})();
