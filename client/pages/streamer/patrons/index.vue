<template>
  <div>
    <PageTitle title="Patrons" />
    <div class="text-pale">
      Patrons are your supporters that pay for membership. You can encourage
      your fans to become supporting members by recognizing Patrons during
      shows. Patrons also have these perks:
      <ul class="list-disc list-inside pt-2">
        <li>
          Unique name - the names chosen by Patrons can only be used by them,
          others are prevented from using names of active members
        </li>
        <li>Patron xmrchats are marked with a star icon</li>
        <li>Ability to Like xmrchats</li>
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
