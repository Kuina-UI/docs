<script setup lang="ts">
import { KTextField } from '@kuina-ui/vue'
import { Copy } from 'lucide-vue-next'
import { ref } from 'vue'

const inviteLink = 'https://kuina.app/invite/7f3k2q9x'

const promoCode = ref('')
const appliedPromoCode = ref('')

function applyPromoCode() {
  appliedPromoCode.value = promoCode.value.trim().toUpperCase()
}

function copyInviteLink() {
  navigator.clipboard.writeText(inviteLink)
}
</script>

<template>
  <div class="grid w-full gap-6 sm:grid-cols-2">
    <KTextField
      v-model="promoCode"
      label="Promo code"
      trailing-action-label="Apply"
      :hint="appliedPromoCode ? `${appliedPromoCode} is applied to your next invoice.` : undefined"
      @trailing-action-click="applyPromoCode"
    />
    <KTextField
      :model-value="inviteLink"
      label="Invite link"
      type="url"
      readonly
      trailing-action-label="Copy"
      :trailing-action-icon="Copy"
      @trailing-action-click="copyInviteLink"
    />
  </div>
</template>
