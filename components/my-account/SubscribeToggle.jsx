import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export function SubscribeToggle() {
  return (
    <div className="flex items-center space-x-2">
      <Switch id="airplane-mode" />
    </div>
  )
}
