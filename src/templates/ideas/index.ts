import { HEROES } from './heroes'
import type { DesignedTemplate } from '../designed/dsl'
import { IDEAS as party } from './themes/party'
import { IDEAS as vacation } from './themes/vacation'
import { IDEAS as photoDump } from './themes/photo-dump'
import { IDEAS as birthday } from './themes/birthday'
import { IDEAS as anniversary } from './themes/anniversary'
import { IDEAS as wedding } from './themes/wedding'
import { IDEAS as graduation } from './themes/graduation'
import { IDEAS as baby } from './themes/baby'
import { IDEAS as holidays } from './themes/holidays'
import { IDEAS as diwali } from './themes/diwali'
import { IDEAS as newYear } from './themes/new-year'
import { IDEAS as summer } from './themes/summer'
import { IDEAS as roadTrip } from './themes/road-trip'
import { IDEAS as food } from './themes/food'
import { IDEAS as pets } from './themes/pets'
import { IDEAS as fitness } from './themes/fitness'
import { IDEAS as concert } from './themes/concert'
import { IDEAS as yearRecap } from './themes/year-recap'
import { IDEAS as valentines } from './themes/valentines'
import { IDEAS as romantic } from './themes/romantic'
import { IDEAS as romanticNights } from './themes/romantic-nights'
import { IDEAS as halloween } from './themes/halloween'
import { IDEAS as cityBreak } from './themes/city-break'
import { IDEAS as hiking } from './themes/hiking'
import { IDEAS as friends } from './themes/friends'

export interface Idea extends DesignedTemplate {
  occasion: string
  samples: string[]
}

export const IDEAS: Idea[] = [
  ...HEROES,
  ...party,
  ...vacation,
  ...photoDump,
  ...birthday,
  ...anniversary,
  ...wedding,
  ...graduation,
  ...baby,
  ...holidays,
  ...diwali,
  ...newYear,
  ...summer,
  ...roadTrip,
  ...food,
  ...pets,
  ...fitness,
  ...concert,
  ...yearRecap,
  ...valentines,
  ...romantic,
  ...romanticNights,
  ...halloween,
  ...cityBreak,
  ...hiking,
  ...friends,
]
