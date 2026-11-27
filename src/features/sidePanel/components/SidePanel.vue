<script setup>
import { usePanelSwitcherStore } from '@/shared/stores/panelSwitcher'

const panelSwitcher = usePanelSwitcherStore()
</script>

<template>
  <div class="position-absolute top-0 start-0 h-100">
    <div class="collapse collapse-horizontal p-2 h-100" id="mainSideCard">
      <div class="card h-auto mh-100 rounded-1" style="width: 400px">
        <div class="card-header flex-shrink-0 d-inline-flex bg-primary">
          <div class="row">
            <div class="col text-light">
              <component :is="panelSwitcher.selected.svg" />
            </div>
            <div class="col col-md-auto text-light">
              <h5 class="offcanvas-title">
                {{ panelSwitcher.selected.title }}
              </h5>
            </div>
            <div class="col">
              <button
                type="button"
                class="btn-close btn-close-white position-absolute end-0 pe-2"
                aria-label="Close"
                data-bs-toggle="collapse"
                data-bs-target="#mainSideCard"
              ></button>
            </div>
          </div>
        </div>
        <div class="card-body overflow-auto">
          <slot></slot>
        </div>
      </div>
    </div>
  </div>

  <!-- test -->

  <!-- <div
    class="offcanvas offcanvas-start overflow-auto m-2 h-auto"
    data-bs-scroll="true"
    data-bs-backdrop="false"
    tabindex="-1"
    id="offcanvasPanel"
    aria-labelledby="offcanvasPanelLabel"
  >
    <div class="offcanvas-header bg-primary text-light">
      <div class="row">
        <div class="col">
          <component :is="panelSwitcher.selected.svg" />
        </div>
        <div class="col col-md-auto">
          <h5 class="offcanvas-title text-light">
            {{ panelSwitcher.selected.title }}
          </h5>
        </div>
      </div>
      <button
        type="button"
        class="text-reset btn-close btn-close-white"
        data-bs-dismiss="offcanvas"
        aria-label="Close"
      ></button>
    </div>
    <div class="offcanvas-body p-0">
      <slot></slot>
    </div>
  </div> -->
</template>

<style scoped></style>
