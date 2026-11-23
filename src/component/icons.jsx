import {
  FiLayout, FiZap, FiSmartphone, FiCode, FiLink, FiRefreshCw, FiSearch, FiServer,
  FiDatabase, FiGlobe, FiLayers, FiLock, FiCreditCard, FiActivity, FiClock, FiShield,
  FiCpu, FiFileText, FiMessageSquare, FiBarChart2, FiUsers, FiTool, FiCheckCircle,
  FiPackage, FiMail, FiTrendingUp, FiBell, FiMap,
} from "react-icons/fi";

const map = {
  layout: FiLayout, zap: FiZap, smartphone: FiSmartphone, code: FiCode, link: FiLink,
  refresh: FiRefreshCw, search: FiSearch, server: FiServer, database: FiDatabase,
  globe: FiGlobe, layers: FiLayers, lock: FiLock, card: FiCreditCard, activity: FiActivity,
  clock: FiClock, shield: FiShield, cpu: FiCpu, filetext: FiFileText, message: FiMessageSquare,
  barchart: FiBarChart2, users: FiUsers, tool: FiTool, checkcircle: FiCheckCircle,
  package: FiPackage, mail: FiMail, trending: FiTrendingUp, bell: FiBell, map: FiMap,
};

export default function Icon({ name, className = "" }) {
  const Cmp = map[name] || FiCheckCircle;
  return <Cmp className={className} aria-hidden="true" />;
}
