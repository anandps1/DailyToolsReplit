import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Globe, Search, Clock, Sun, Moon } from "lucide-react";

interface TimeZone {
  id: string;
  city: string;
  country: string;
  timezone: string;
  flag: string;
}

const allTimeZones: TimeZone[] = [
  { id: "ny", city: "New York", country: "USA", timezone: "America/New_York", flag: "🇺🇸" },
  { id: "london", city: "London", country: "UK", timezone: "Europe/London", flag: "🇬🇧" },
  { id: "tokyo", city: "Tokyo", country: "Japan", timezone: "Asia/Tokyo", flag: "🇯🇵" },
  { id: "sydney", city: "Sydney", country: "Australia", timezone: "Australia/Sydney", flag: "🇦🇺" },
  { id: "paris", city: "Paris", country: "France", timezone: "Europe/Paris", flag: "🇫🇷" },
  { id: "berlin", city: "Berlin", country: "Germany", timezone: "Europe/Berlin", flag: "🇩🇪" },
  { id: "dubai", city: "Dubai", country: "UAE", timezone: "Asia/Dubai", flag: "🇦🇪" },
  { id: "singapore", city: "Singapore", country: "Singapore", timezone: "Asia/Singapore", flag: "🇸🇬" },
  { id: "hongkong", city: "Hong Kong", country: "China", timezone: "Asia/Hong_Kong", flag: "🇭🇰" },
  { id: "mumbai", city: "Mumbai", country: "India", timezone: "Asia/Kolkata", flag: "🇮🇳" },
  { id: "moscow", city: "Moscow", country: "Russia", timezone: "Europe/Moscow", flag: "🇷🇺" },
  { id: "saopaulo", city: "São Paulo", country: "Brazil", timezone: "America/Sao_Paulo", flag: "🇧🇷" },
  { id: "mexico", city: "Mexico City", country: "Mexico", timezone: "America/Mexico_City", flag: "🇲🇽" },
  { id: "toronto", city: "Toronto", country: "Canada", timezone: "America/Toronto", flag: "🇨🇦" },
  { id: "losangeles", city: "Los Angeles", country: "USA", timezone: "America/Los_Angeles", flag: "🇺🇸" },
  { id: "chicago", city: "Chicago", country: "USA", timezone: "America/Chicago", flag: "🇺🇸" },
  { id: "denver", city: "Denver", country: "USA", timezone: "America/Denver", flag: "🇺🇸" },
  { id: "seoul", city: "Seoul", country: "South Korea", timezone: "Asia/Seoul", flag: "🇰🇷" },
  { id: "bangkok", city: "Bangkok", country: "Thailand", timezone: "Asia/Bangkok", flag: "🇹🇭" },
  { id: "istanbul", city: "Istanbul", country: "Turkey", timezone: "Europe/Istanbul", flag: "🇹🇷" },
  { id: "cairo", city: "Cairo", country: "Egypt", timezone: "Africa/Cairo", flag: "🇪🇬" },
  { id: "lagos", city: "Lagos", country: "Nigeria", timezone: "Africa/Lagos", flag: "🇳🇬" },
  { id: "johannesburg", city: "Johannesburg", country: "South Africa", timezone: "Africa/Johannesburg", flag: "🇿🇦" },
  { id: "perth", city: "Perth", country: "Australia", timezone: "Australia/Perth", flag: "🇦🇺" },
  { id: "auckland", city: "Auckland", country: "New Zealand", timezone: "Pacific/Auckland", flag: "🇳🇿" },
  { id: "beijing", city: "Beijing", country: "China", timezone: "Asia/Shanghai", flag: "🇨🇳" },
  { id: "madrid", city: "Madrid", country: "Spain", timezone: "Europe/Madrid", flag: "🇪🇸" },
  { id: "rome", city: "Rome", country: "Italy", timezone: "Europe/Rome", flag: "🇮🇹" },
  { id: "amsterdam", city: "Amsterdam", country: "Netherlands", timezone: "Europe/Amsterdam", flag: "🇳🇱" },
  { id: "stockholm", city: "Stockholm", country: "Sweden", timezone: "Europe/Stockholm", flag: "🇸🇪" },
  { id: "oslo", city: "Oslo", country: "Norway", timezone: "Europe/Oslo", flag: "🇳🇴" },
  { id: "copenhagen", city: "Copenhagen", country: "Denmark", timezone: "Europe/Copenhagen", flag: "🇩🇰" },
  { id: "helsinki", city: "Helsinki", country: "Finland", timezone: "Europe/Helsinki", flag: "🇫🇮" },
  { id: "vienna", city: "Vienna", country: "Austria", timezone: "Europe/Vienna", flag: "🇦🇹" },
  { id: "zurich", city: "Zurich", country: "Switzerland", timezone: "Europe/Zurich", flag: "🇨🇭" },
  { id: "brussels", city: "Brussels", country: "Belgium", timezone: "Europe/Brussels", flag: "🇧🇪" },
  { id: "lisbon", city: "Lisbon", country: "Portugal", timezone: "Europe/Lisbon", flag: "🇵🇹" },
  { id: "athens", city: "Athens", country: "Greece", timezone: "Europe/Athens", flag: "🇬🇷" },
  { id: "bucharest", city: "Bucharest", country: "Romania", timezone: "Europe/Bucharest", flag: "🇷🇴" },
  { id: "warsaw", city: "Warsaw", country: "Poland", timezone: "Europe/Warsaw", flag: "🇵🇱" },
  { id: "prague", city: "Prague", country: "Czech Republic", timezone: "Europe/Prague", flag: "🇨🇿" },
  { id: "budapest", city: "Budapest", country: "Hungary", timezone: "Europe/Budapest", flag: "🇭🇺" },
  { id: "sofia", city: "Sofia", country: "Bulgaria", timezone: "Europe/Sofia", flag: "🇧🇬" },
  { id: "kiev", city: "Kiev", country: "Ukraine", timezone: "Europe/Kiev", flag: "🇺🇦" },
  { id: "manila", city: "Manila", country: "Philippines", timezone: "Asia/Manila", flag: "🇵🇭" },
  { id: "jakarta", city: "Jakarta", country: "Indonesia", timezone: "Asia/Jakarta", flag: "🇮🇩" },
  { id: "kualalumpur", city: "Kuala Lumpur", country: "Malaysia", timezone: "Asia/Kuala_Lumpur", flag: "🇲🇾" },
  { id: "karachi", city: "Karachi", country: "Pakistan", timezone: "Asia/Karachi", flag: "🇵🇰" },
  { id: "dhaka", city: "Dhaka", country: "Bangladesh", timezone: "Asia/Dhaka", flag: "🇧🇩" },
  { id: "colombo", city: "Colombo", country: "Sri Lanka", timezone: "Asia/Colombo", flag: "🇱🇰" },
  { id: "kathmandu", city: "Kathmandu", country: "Nepal", timezone: "Asia/Kathmandu", flag: "🇳🇵" },
  { id: "riyadh", city: "Riyadh", country: "Saudi Arabia", timezone: "Asia/Riyadh", flag: "🇸🇦" },
  { id: "tehran", city: "Tehran", country: "Iran", timezone: "Asia/Tehran", flag: "🇮🇷" },
  { id: "baghdad", city: "Baghdad", country: "Iraq", timezone: "Asia/Baghdad", flag: "🇮🇶" },
  { id: "kuwait", city: "Kuwait City", country: "Kuwait", timezone: "Asia/Kuwait", flag: "🇰🇼" },
  { id: "doha", city: "Doha", country: "Qatar", timezone: "Asia/Qatar", flag: "🇶🇦" },
  { id: "beirut", city: "Beirut", country: "Lebanon", timezone: "Asia/Beirut", flag: "🇱🇧" },
  { id: "damascus", city: "Damascus", country: "Syria", timezone: "Asia/Damascus", flag: "🇸🇾" },
  { id: "amman", city: "Amman", country: "Jordan", timezone: "Asia/Amman", flag: "🇯🇴" },
  { id: "jerusalem", city: "Jerusalem", country: "Israel", timezone: "Asia/Jerusalem", flag: "🇮🇱" },
  { id: "casablanca", city: "Casablanca", country: "Morocco", timezone: "Africa/Casablanca", flag: "🇲🇦" },
  { id: "algiers", city: "Algiers", country: "Algeria", timezone: "Africa/Algiers", flag: "🇩🇿" },
  { id: "tunis", city: "Tunis", country: "Tunisia", timezone: "Africa/Tunis", flag: "🇹🇳" },
  { id: "tripoli", city: "Tripoli", country: "Libya", timezone: "Africa/Tripoli", flag: "🇱🇾" },
  { id: "nairobi", city: "Nairobi", country: "Kenya", timezone: "Africa/Nairobi", flag: "🇰🇪" },
  { id: "addisababa", city: "Addis Ababa", country: "Ethiopia", timezone: "Africa/Addis_Ababa", flag: "🇪🇹" },
  { id: "kampala", city: "Kampala", country: "Uganda", timezone: "Africa/Kampala", flag: "🇺🇬" },
  { id: "kinshasa", city: "Kinshasa", country: "Congo", timezone: "Africa/Kinshasa", flag: "🇨🇩" },
  { id: "luanda", city: "Luanda", country: "Angola", timezone: "Africa/Luanda", flag: "🇦🇴" },
  { id: "maputo", city: "Maputo", country: "Mozambique", timezone: "Africa/Maputo", flag: "🇲🇿" },
  { id: "harare", city: "Harare", country: "Zimbabwe", timezone: "Africa/Harare", flag: "🇿🇼" },
  { id: "lusaka", city: "Lusaka", country: "Zambia", timezone: "Africa/Lusaka", flag: "🇿🇲" },
  { id: "gaborone", city: "Gaborone", country: "Botswana", timezone: "Africa/Gaborone", flag: "🇧🇼" },
  { id: "windhoek", city: "Windhoek", country: "Namibia", timezone: "Africa/Windhoek", flag: "🇳🇦" },
  { id: "capetown", city: "Cape Town", country: "South Africa", timezone: "Africa/Johannesburg", flag: "🇿🇦" },
  { id: "buenosaires", city: "Buenos Aires", country: "Argentina", timezone: "America/Argentina/Buenos_Aires", flag: "🇦🇷" },
  { id: "santiago", city: "Santiago", country: "Chile", timezone: "America/Santiago", flag: "🇨🇱" },
  { id: "lima", city: "Lima", country: "Peru", timezone: "America/Lima", flag: "🇵🇪" },
  { id: "bogota", city: "Bogotá", country: "Colombia", timezone: "America/Bogota", flag: "🇨🇴" },
  { id: "caracas", city: "Caracas", country: "Venezuela", timezone: "America/Caracas", flag: "🇻🇪" },
  { id: "quito", city: "Quito", country: "Ecuador", timezone: "America/Guayaquil", flag: "🇪🇨" },
  { id: "lapaz", city: "La Paz", country: "Bolivia", timezone: "America/La_Paz", flag: "🇧🇴" },
  { id: "asuncion", city: "Asunción", country: "Paraguay", timezone: "America/Asuncion", flag: "🇵🇾" },
  { id: "montevideo", city: "Montevideo", country: "Uruguay", timezone: "America/Montevideo", flag: "🇺🇾" },
  { id: "brasilia", city: "Brasília", country: "Brazil", timezone: "America/Sao_Paulo", flag: "🇧🇷" },
  { id: "riodejaneiro", city: "Rio de Janeiro", country: "Brazil", timezone: "America/Sao_Paulo", flag: "🇧🇷" },
  { id: "salvador", city: "Salvador", country: "Brazil", timezone: "America/Bahia", flag: "🇧🇷" },
  { id: "fortaleza", city: "Fortaleza", country: "Brazil", timezone: "America/Fortaleza", flag: "🇧🇷" },
  { id: "recife", city: "Recife", country: "Brazil", timezone: "America/Recife", flag: "🇧🇷" },
  { id: "manaus", city: "Manaus", country: "Brazil", timezone: "America/Manaus", flag: "🇧🇷" },
  { id: "belem", city: "Belém", country: "Brazil", timezone: "America/Belem", flag: "🇧🇷" },
  { id: "curitiba", city: "Curitiba", country: "Brazil", timezone: "America/Sao_Paulo", flag: "🇧🇷" },
  { id: "portoalegre", city: "Porto Alegre", country: "Brazil", timezone: "America/Sao_Paulo", flag: "🇧🇷" },
  { id: "goiania", city: "Goiânia", country: "Brazil", timezone: "America/Sao_Paulo", flag: "🇧🇷" },
  { id: "vancouver", city: "Vancouver", country: "Canada", timezone: "America/Vancouver", flag: "🇨🇦" },
  { id: "calgary", city: "Calgary", country: "Canada", timezone: "America/Edmonton", flag: "🇨🇦" },
  { id: "winnipeg", city: "Winnipeg", country: "Canada", timezone: "America/Winnipeg", flag: "🇨🇦" },
  { id: "montreal", city: "Montreal", country: "Canada", timezone: "America/Toronto", flag: "🇨🇦" },
  { id: "ottawa", city: "Ottawa", country: "Canada", timezone: "America/Toronto", flag: "🇨🇦" },
  { id: "halifax", city: "Halifax", country: "Canada", timezone: "America/Halifax", flag: "🇨🇦" },
  { id: "stjohns", city: "St. John's", country: "Canada", timezone: "America/St_Johns", flag: "🇨🇦" }
];

const getColorForIndex = (index: number) => {
  const colors = [
    'bg-gradient-to-br from-blue-500 to-blue-600',
    'bg-gradient-to-br from-green-500 to-green-600', 
    'bg-gradient-to-br from-purple-500 to-purple-600',
    'bg-gradient-to-br from-red-500 to-red-600',
    'bg-gradient-to-br from-yellow-500 to-yellow-600',
    'bg-gradient-to-br from-pink-500 to-pink-600',
    'bg-gradient-to-br from-indigo-500 to-indigo-600',
    'bg-gradient-to-br from-teal-500 to-teal-600',
    'bg-gradient-to-br from-orange-500 to-orange-600',
    'bg-gradient-to-br from-cyan-500 to-cyan-600',
    'bg-gradient-to-br from-emerald-500 to-emerald-600',
    'bg-gradient-to-br from-violet-500 to-violet-600',
    'bg-gradient-to-br from-rose-500 to-rose-600',
    'bg-gradient-to-br from-sky-500 to-sky-600',
    'bg-gradient-to-br from-lime-500 to-lime-600',
    'bg-gradient-to-br from-amber-500 to-amber-600'
  ];
  return colors[index % colors.length];
};

const popularTimeZones = allTimeZones.slice(0, 25); // First 25 as popular

export default function WorldTime() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTimeZones, setSelectedTimeZones] = useState<TimeZone[]>(
    allTimeZones.slice(0, 8) // Show first 8 by default
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date, timezone: string) => {
    return {
      time: date.toLocaleTimeString("en-US", {
        timeZone: timezone,
        hour12: true,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      }),
      date: date.toLocaleDateString("en-US", {
        timeZone: timezone,
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    };
  };

  const getTimeOfDay = (timezone: string) => {
    const hour = parseInt(currentTime.toLocaleTimeString("en-US", {
      timeZone: timezone,
      hour12: false,
      hour: "2-digit"
    }));
    
    if (hour >= 6 && hour < 12) return { icon: Sun, color: "text-yellow-500", period: "Morning" };
    if (hour >= 12 && hour < 18) return { icon: Sun, color: "text-orange-500", period: "Afternoon" };
    if (hour >= 18 && hour < 22) return { icon: Sun, color: "text-orange-600", period: "Evening" };
    return { icon: Moon, color: "text-blue-400", period: "Night" };
  };

  const filteredTimeZones = allTimeZones.filter(tz =>
    tz.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tz.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addTimeZone = (timezone: TimeZone) => {
    if (!selectedTimeZones.find(tz => tz.id === timezone.id)) {
      setSelectedTimeZones([...selectedTimeZones, timezone]);
    }
  };

  const removeTimeZone = (timezoneId: string) => {
    setSelectedTimeZones(selectedTimeZones.filter(tz => tz.id !== timezoneId));
  };

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardContent className="p-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
                <Globe className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">World Time</h2>
            </div>
            <p className="text-muted-foreground">Live time zones from around the world</p>
          </div>

          {/* Search and Add */}
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search for a city or country..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-timezone"
              />
            </div>

            {searchQuery && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 max-h-48 overflow-y-auto">
                {filteredTimeZones.map((timezone) => (
                  <Button
                    key={timezone.id}
                    variant="outline"
                    size="sm"
                    onClick={() => addTimeZone(timezone)}
                    className="justify-start text-left h-auto p-2"
                    disabled={selectedTimeZones.find(tz => tz.id === timezone.id) !== undefined}
                    data-testid={`button-add-timezone-${timezone.id}`}
                  >
                    <span className="mr-2">{timezone.flag}</span>
                    <div>
                      <div className="font-semibold text-xs">{timezone.city}</div>
                      <div className="text-xs text-muted-foreground">{timezone.country}</div>
                    </div>
                  </Button>
                ))}
              </div>
            )}
          </div>

          {/* Time Zones Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {selectedTimeZones.map((timezone, index) => {
              const timeData = formatTime(currentTime, timezone.timezone);
              const timeOfDay = getTimeOfDay(timezone.timezone);
              const Icon = timeOfDay.icon;
              const cardColor = getColorForIndex(index);

              return (
                <div
                  key={timezone.id}
                  className={`relative ${cardColor} text-white rounded-lg p-4 hover:shadow-lg transition-all hover:scale-105`}
                  data-testid={`timezone-card-${timezone.id}`}
                >
                  <button
                    onClick={() => removeTimeZone(timezone.id)}
                    className="absolute top-2 right-2 text-white/70 hover:text-white text-lg font-bold transition-colors"
                    data-testid={`button-remove-timezone-${timezone.id}`}
                  >
                    ×
                  </button>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{timezone.flag}</span>
                      <div>
                        <div className="font-bold text-base text-white">{timezone.city}</div>
                        <div className="text-sm text-white/80">{timezone.country}</div>
                      </div>
                    </div>

                    <div className="text-center">
                      <div className="text-2xl font-mono font-bold text-white" data-testid={`time-${timezone.id}`}>
                        {timeData.time}
                      </div>
                      <div className="text-sm text-white/80">{timeData.date}</div>
                    </div>

                    <div className="flex items-center justify-center gap-2 text-sm">
                      <Icon className="h-4 w-4 text-white/90" />
                      <span className="text-white/90">{timeOfDay.period}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {selectedTimeZones.length === 0 && (
            <div className="text-center py-8">
              <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Search and add time zones to get started</p>
            </div>
          )}

          {/* Quick Add Popular Cities */}
          <div className="border-t border-border pt-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Quick Add Popular Cities</h3>
            <div className="flex flex-wrap gap-2">
              {popularTimeZones.slice(0, 12).map((timezone) => (
                <Button
                  key={timezone.id}
                  variant="outline"
                  size="sm"
                  onClick={() => addTimeZone(timezone)}
                  disabled={selectedTimeZones.find(tz => tz.id === timezone.id) !== undefined}
                  className="text-xs"
                  data-testid={`button-quick-add-${timezone.id}`}
                >
                  {timezone.flag} {timezone.city}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}