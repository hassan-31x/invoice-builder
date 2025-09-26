import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Database, Plus, SettingsIcon, SquareStackIcon } from 'lucide-react'

type Props = {}

const TabList = (props: Props) => {
  return (
    <TabsList className="flex items-center flex-col justify-evenly w-full bg-transparent h-fit gap-4 pt-4">
      <TabsTrigger
        value="Components"
        className="data-[state=active]:bg-slate-700 data-[state=active]:text-white w-10 h-10 p-0 text-slate-400 border-none hover:bg-slate-700 hover:text-white transition-colors"
      >
        <Plus size={18} />
      </TabsTrigger>
      <TabsTrigger
        value="Settings"
        className="w-10 h-10 p-0 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-400 border-none hover:bg-slate-700 hover:text-white transition-colors"
      >
        <SettingsIcon size={18} />
      </TabsTrigger>
    </TabsList>
  )
}

export default TabList