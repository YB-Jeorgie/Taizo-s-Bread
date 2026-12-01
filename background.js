chrome.action.onClicked.addListener((tab) => {
  // Prevent error on internal chrome:// or empty pages
  if (!tab.url || tab.url.startsWith('chrome://') || tab.url.startsWith('chrome-extension://')) {
    console.log('Cannot run on internal Chrome pages. Open a regular website first!');
    return;
  }

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      // Prevent running twice at the same time
      if (document.getElementById('prank-overlay')) return;

      const handUrl = chrome.runtime.getURL('hand.png');
      const breadUrl = chrome.runtime.getURL('bread.png');

      // Create full-screen container
      const overlay = document.createElement('div');
      overlay.id = 'prank-overlay';
      Object.assign(overlay.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: '999999',
        overflow: 'hidden'
      });
      document.body.appendChild(overlay);

      // Create Hand Element (starts off-screen right)
      const hand = document.createElement('img');
      hand.src = handUrl;
      Object.assign(hand.style, {
        position: 'absolute',
        top: '30%',
        right: '-600px',
        width: '500px',
        transition: 'all 1.2s ease-in-out',
        zIndex: '1000001'
      });
      overlay.appendChild(hand);

      // Create Bread Element (hidden initially)
      const bread = document.createElement('img');
      bread.src = breadUrl;
      Object.assign(bread.style, {
        position: 'absolute',
        top: '32%',
        right: '-600px',
        width: '300px',
        transition: 'all 1.2s ease-in-out',
        zIndex: '1000000'
      });
      overlay.appendChild(bread);

      // Prepare webpage content to be "grabbed" and shrunk
      document.body.style.transition = 'all 1.2s ease-in-out';
      document.body.style.transformOrigin = 'center center';

      // --- ANIMATION TIMELINE ---

      // 1. Hand slides in to the center of the window
      setTimeout(() => {
        hand.style.right = '35%';
      }, 100);

      // 2. Hand "grabs" the page and pulls it off-screen right
      setTimeout(() => {
        document.body.style.transform = 'scale(0.3) translateX(2500px)';
        hand.style.right = '-600px';
      }, 1500);

      // 3. Hand comes back holding the loaf of bread
      setTimeout(() => {
        document.body.innerHTML = '';
        document.body.style.transform = 'none';
        document.body.style.backgroundColor = '#1e1e1e';
        document.body.appendChild(overlay);

        hand.style.right = '35%';
        bread.style.right = '48%';
      }, 3000);

      // 4. Hand releases the bread and slides away
      setTimeout(() => {
        hand.style.right = '-600px';
      }, 4500);
    }
  });
});
