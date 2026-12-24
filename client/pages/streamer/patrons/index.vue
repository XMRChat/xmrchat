<template>
  <div>
    <PageTitle :title="$t('streamerPatronsTitle')" />
    <div class="text-pale">
      {{ $t("streamerPatronsDes") }}
      <ul class="list-disc list-inside pt-2">
        <li>
          {{ $t("patronPerksList.item1") }}
        </li>
        <li>{{ $t("patronPerksList.item2") }}</li>
        <li>{{ $t("patronPerksList.item3") }}</li>
      </ul>
    </div>
    <div class="flex flex-col gap-20 pt-8">
      <MembershipLevels />
      <!-- <PatronMessages /> -->
      <ActiveMemberships />
      <ExpiredMemberships />
    </div>
  </div>
</template>
