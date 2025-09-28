import { Filter, X, Cpu, Terminal, Database, Zap, Users, Layers, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { departments } from "@/lib/mockData";

interface FilterSidebarProps {
  selectedDepartments: string[];
  selectedCategories: string[];
  selectedPopularity: string[];
  onDepartmentChange: (department: string) => void;
  onCategoryChange: (category: string) => void;
  onPopularityChange: (popularity: string) => void;
  onClearFilters: () => void;
}

const categories = [
  'Communication',
  'Development',
  'Project Management',
  'CRM',
  'HR',
  'Design',
  'Documentation'
];

const popularityLevels = [
  { value: 'high', label: 'High', count: 5, color: 'hot-pink' },
  { value: 'medium', label: 'Medium', count: 3, color: 'electric-orange' },
  { value: 'low', label: 'Low', count: 0, color: 'starlight' }
];

export const FilterSidebar = ({
  selectedDepartments,
  selectedCategories,
  selectedPopularity,
  onDepartmentChange,
  onCategoryChange,
  onPopularityChange,
  onClearFilters
}: FilterSidebarProps) => {
  const activeFiltersCount = selectedDepartments.length + selectedCategories.length + selectedPopularity.length;

  return (
    <div className="w-80 space-y-6">
      {/* Neural Filter Interface */}
      <Card className="border-neon bg-gradient-to-br from-void-dark to-cosmic-gray/50">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-neon-blue to-plasma-purple rounded-xl flex items-center justify-center neon-glow">
                <Cpu className="h-6 w-6 text-cosmic-white" />
              </div>
              <div>
                <CardTitle className="text-xl font-heading font-bold text-gradient-primary font-mono">NEURAL_FILTERS</CardTitle>
                <p className="text-xs text-starlight font-mono">&gt; Advanced query processing</p>
              </div>
              {activeFiltersCount > 0 && (
                <Badge className="bg-gradient-to-r from-hot-pink to-electric-orange text-cosmic-white border-0 shadow-lg animate-neon-pulse neon-glow">
                  {activeFiltersCount}
                </Badge>
              )}
            </div>
            {activeFiltersCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearFilters}
                className="text-starlight hover:text-hot-pink hover:bg-hot-pink/10 rounded-lg transition-all duration-200 font-mono"
              >
                <X className="h-4 w-4 mr-1" />
                RESET
              </Button>
            )}
          </div>
        </CardHeader>
      </Card>

      {/* Neural Department Filter */}
      <Card className="border-neon-purple bg-gradient-to-br from-void-dark to-cosmic-gray/30 hover:from-void-dark hover:to-cosmic-gray/50 transition-all duration-200">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-heading font-bold flex items-center gap-2 text-plasma-purple font-mono">
            <div className="w-8 h-8 bg-gradient-to-r from-plasma-purple to-hot-pink rounded-lg flex items-center justify-center">
              <Users className="h-4 w-4 text-cosmic-white" />
            </div>
            DEPT_NODES
          </CardTitle>
          <p className="text-xs text-starlight font-mono">&gt; Filter by neural networks</p>
        </CardHeader>
        <CardContent className="space-y-3">
          {departments.map((dept) => (
            <div key={dept} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-plasma-purple/10 transition-colors duration-200 border border-transparent hover:border-plasma-purple/30">
              <Checkbox
                id={`dept-${dept}`}
                checked={selectedDepartments.includes(dept)}
                onCheckedChange={() => onDepartmentChange(dept)}
                className="data-[state=checked]:bg-plasma-purple data-[state=checked]:border-plasma-purple"
              />
              <Label 
                htmlFor={`dept-${dept}`} 
                className="text-sm font-medium cursor-pointer flex-1 hover:text-plasma-purple transition-colors duration-200 font-mono"
              >
                {dept.toUpperCase()}
              </Label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Neural Category Filter */}
      <Card className="border-neon bg-gradient-to-br from-void-dark to-cosmic-gray/30 hover:from-void-dark hover:to-cosmic-gray/50 transition-all duration-200">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-heading font-bold flex items-center gap-2 text-neon-blue font-mono">
            <div className="w-8 h-8 bg-gradient-to-r from-neon-blue to-cyber-cyan rounded-lg flex items-center justify-center">
              <Layers className="h-4 w-4 text-cosmic-white" />
            </div>
            APP_MODULES
          </CardTitle>
          <p className="text-xs text-starlight font-mono">&gt; Filter by system modules</p>
        </CardHeader>
        <CardContent className="space-y-3">
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-neon-blue/10 transition-colors duration-200 border border-transparent hover:border-neon-blue/30">
              <Checkbox
                id={`cat-${category}`}
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => onCategoryChange(category)}
                className="data-[state=checked]:bg-neon-blue data-[state=checked]:border-neon-blue"
              />
              <Label 
                htmlFor={`cat-${category}`} 
                className="text-sm font-medium cursor-pointer flex-1 hover:text-neon-blue transition-colors duration-200 font-mono"
              >
                {category.toUpperCase()}
              </Label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Neural Popularity Filter */}
      <Card className="border-neon-green bg-gradient-to-br from-void-dark to-cosmic-gray/30 hover:from-void-dark hover:to-cosmic-gray/50 transition-all duration-200">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-heading font-bold flex items-center gap-2 text-neon-green font-mono">
            <div className="w-8 h-8 bg-gradient-to-r from-neon-green to-cyber-cyan rounded-lg flex items-center justify-center">
              <TrendingUp className="h-4 w-4 text-cosmic-white" />
            </div>
            ENERGY_LEVELS
          </CardTitle>
          <p className="text-xs text-starlight font-mono">&gt; Filter by system load</p>
        </CardHeader>
        <CardContent className="space-y-3">
          {popularityLevels.map((level) => (
            <div key={level.value} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-neon-green/10 transition-colors duration-200 border border-transparent hover:border-neon-green/30">
              <Checkbox
                id={`pop-${level.value}`}
                checked={selectedPopularity.includes(level.value)}
                onCheckedChange={() => onPopularityChange(level.value)}
                className="data-[state=checked]:bg-neon-green data-[state=checked]:border-neon-green"
              />
              <Label 
                htmlFor={`pop-${level.value}`} 
                className="text-sm font-medium cursor-pointer flex-1 flex items-center justify-between hover:text-neon-green transition-colors duration-200 font-mono"
              >
                <span className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full ${
                    level.value === 'high' ? 'bg-hot-pink animate-neon-pulse' :
                    level.value === 'medium' ? 'bg-electric-orange' : 'bg-starlight'
                  }`}></span>
                  {level.label.toUpperCase()} LOAD
                </span>
                <Badge variant="outline" className="text-xs bg-gradient-to-r from-neon-green/20 to-cyber-cyan/20 border-neon-green text-neon-green font-mono">
                  {level.count}
                </Badge>
              </Label>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};