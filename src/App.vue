<template>
  <div class="app-wrapper">
    <router-view />
  </div>
</template>

<style>
/* This CSS makes it look like a real website, not a default app */
* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  font-family: 'Segoe UI', sans-serif;
  background-color: #f0f2f5; /* Light grey like Facebook/LinkedIn */
  color: #333;
}

.app-wrapper {
  width: 100%;
  min-height: 100vh;
}
</style>