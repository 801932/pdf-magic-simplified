
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ToolCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  link: string;
}

const ToolCard = ({ title, description, icon, link }: ToolCardProps) => {
  return (
    <Card className="h-full transition-all hover:shadow-md">
      <CardHeader>
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          {icon}
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
      </CardContent>
      <CardFooter>
        <Link to={link} className="w-full">
          <Button className="w-full bg-primary hover:bg-primary/90">
            Use Tool
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default ToolCard;
