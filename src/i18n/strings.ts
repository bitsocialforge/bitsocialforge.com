import type { Strings } from "./context";
import type { LanguageCode } from "./languages";
import ar from "./ar.json";
import bn from "./bn.json";
import ca from "./ca.json";
import cs from "./cs.json";
import da from "./da.json";
import de from "./de.json";
import el from "./el.json";
import en from "./en.json";
import es from "./es.json";
import fa from "./fa.json";
import fi from "./fi.json";
import fil from "./fil.json";
import fr from "./fr.json";
import he from "./he.json";
import hi from "./hi.json";
import hu from "./hu.json";
import id from "./id.json";
import it from "./it.json";
import ja from "./ja.json";
import ko from "./ko.json";
import mr from "./mr.json";
import nl from "./nl.json";
import no from "./no.json";
import pl from "./pl.json";
import pt from "./pt.json";
import ro from "./ro.json";
import ru from "./ru.json";
import sq from "./sq.json";
import sv from "./sv.json";
import te from "./te.json";
import th from "./th.json";
import tr from "./tr.json";
import uk from "./uk.json";
import ur from "./ur.json";
import vi from "./vi.json";
import zh from "./zh.json";

// Only the build reads these files. A page ships with its own language and nothing else.
export const strings: Record<LanguageCode, Strings> = {
  ar,
  bn,
  ca,
  cs,
  da,
  de,
  el,
  en,
  es,
  fa,
  fi,
  fil,
  fr,
  he,
  hi,
  hu,
  id,
  it,
  ja,
  ko,
  mr,
  nl,
  no,
  pl,
  pt,
  ro,
  ru,
  sq,
  sv,
  te,
  th,
  tr,
  uk,
  ur,
  vi,
  zh,
};
