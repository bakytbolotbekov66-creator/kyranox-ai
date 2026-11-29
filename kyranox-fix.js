window.addEventListener('error', function(event) {
      console.error('KYRANOX ERROR:', event.message);
      });

      window.addEventListener('unhandledrejection', function(event) {
        console.error('KYRANOX PROMISE ERROR:', event.reason);
        });

        console.log('KYRANOX diagnostic script loaded');
})