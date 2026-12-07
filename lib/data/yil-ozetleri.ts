// Uydu yıl özetleri (scripts/yil-ozeti.mjs çıktıları). Yeni yıl eklenince buraya da ekleyin.
import type { YilOzeti } from '@/components/yil-ozeti/UyduBolumu'
import y2012 from './yil-ozeti-2012.json'
import y2013 from './yil-ozeti-2013.json'
import y2014 from './yil-ozeti-2014.json'
import y2015 from './yil-ozeti-2015.json'
import y2016 from './yil-ozeti-2016.json'
import y2017 from './yil-ozeti-2017.json'
import y2018 from './yil-ozeti-2018.json'
import y2019 from './yil-ozeti-2019.json'
import y2020 from './yil-ozeti-2020.json'
import y2021 from './yil-ozeti-2021.json'
import y2022 from './yil-ozeti-2022.json'
import y2023 from './yil-ozeti-2023.json'
import y2024 from './yil-ozeti-2024.json'
import y2025 from './yil-ozeti-2025.json'
import y2026 from './yil-ozeti-2026.json'

export const YIL_OZETLERI: Record<number, YilOzeti> = {
  2012: y2012 as YilOzeti,
  2013: y2013 as YilOzeti,
  2014: y2014 as YilOzeti,
  2015: y2015 as YilOzeti,
  2016: y2016 as YilOzeti,
  2017: y2017 as YilOzeti,
  2018: y2018 as YilOzeti,
  2019: y2019 as YilOzeti,
  2020: y2020 as YilOzeti,
  2021: y2021 as YilOzeti,
  2022: y2022 as YilOzeti,
  2023: y2023 as YilOzeti,
  2024: y2024 as YilOzeti,
  2025: y2025 as YilOzeti,
  2026: y2026 as YilOzeti,
}
