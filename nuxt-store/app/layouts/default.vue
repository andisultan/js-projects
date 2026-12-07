<template>
  <div class="overflow-y-auto overflow-x-hidden min-h-dvh flex flex-col justify-between">
    <SiteHeader />
    <main class="flex-1">
        <slot />
    </main>
    <SiteFooter />
  </div>
</template>