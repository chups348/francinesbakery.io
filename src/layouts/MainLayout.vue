<template>
  <q-layout view="lHh Lpr lFf" class="bg-secondary">
    <q-header class="overlay-bg q-pa-md">
      <q-toolbar class="bg-transparent q-pt-md">
        <q-avatar class="logo-avatar" size="50px">
          <img src="~/assets/inverse-fb-logo.png" class="" alt="Francine's Bakery Logo" />
        </q-avatar>
        <q-toolbar-title> </q-toolbar-title>
        <q-space></q-space>
        <div v-if="$q.screen.gt.sm" class="row items-center q-gutter-md nav-lg">
          <q-btn flat to="/home" label="Home" class="nav-button" exact exact-active-class="nav-button--active" />
          <q-btn flat to="/about" label="About Us" class="nav-button" exact-active-class="nav-button--active" />
          <q-btn flat to="/menu" label="Menu" class="nav-button" exact-active-class="nav-button--active" />
          <q-btn flat to="/gallery" label="Gallery" class="nav-button" exact-active-class="nav-button--active" />
          <q-btn flat to="/contact" label="Contact Us" class="nav-button" exact-active-class="nav-button--active" />
        </div>
        <q-btn v-else flat round dense icon="reorder" class="q-mr-xs"
          ><q-menu>
            <q-list style="min-width: 100px">
              <q-item clickable v-close-popup to="/home">
                <q-item-section>Home</q-item-section>
              </q-item>
              <q-item clickable v-close-popup to="/about">
                <q-item-section>About Us</q-item-section>
              </q-item>
              <q-item clickable v-close-popup to="/menu">
                <q-item-section>Menu</q-item-section>
              </q-item>
              <q-item clickable v-close-popup to="/gallery">
                <q-item-section>Gallery</q-item-section>
              </q-item>
              <q-item clickable v-close-popup to="/contact">
                <q-item-section>Contact Us</q-item-section>
              </q-item>
            </q-list>
          </q-menu>
        </q-btn>
      </q-toolbar>
    </q-header>
    <q-page-container>
      <router-view />
    </q-page-container>
    <q-footer elevated class="text-white">
      <q-toolbar>
        <q-toolbar-title>
          <div class="text-subtitle2">© {{ new Date().getFullYear() }} Francine's Bakery. All rights reserved.</div>
        </q-toolbar-title>
      </q-toolbar>
    </q-footer>
  </q-layout>
</template>
<script>
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'MainLayout',
  setup() {
    return {}
  },
})
</script>

<style lang="css" scoped>
.overlay-bg {  background: transparent !important;
  box-shadow: none !important;
  position: absolute !important;
  top: 0;
  left: 0;
  width: 100%;
   padding: 0;
  z-index: 100;
}

.nav-button {
  color: white;
  font-weight: 400;
  letter-spacing: 2px;
  transition: all 0.3s ease;
}

.nav-button:hover {
  text-decoration: underline;
  background: none;

}
.nav-button--active {
  text-decoration: underline;
  font-weight: 600;
  position: relative;
}
.nav-button--active::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  height: 2px;
  background-color: #e7c77a;
}

</style>
