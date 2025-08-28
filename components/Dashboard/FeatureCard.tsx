'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DivideIcon as LucideIcon } from 'lucide-react';
import Link from 'next/link';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  gradient: string;
  stats?: string;
}

export default function FeatureCard({ title, description, icon: Icon, href, gradient, stats }: FeatureCardProps) {
  return (
    <Card className="group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-gray-50 hover:from-white hover:to-blue-50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className={`p-3 rounded-lg bg-gradient-to-r ${gradient}`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          {stats && (
            <div className="text-right">
              <p className="text-2xl font-bold text-gray-900">{stats}</p>
              <p className="text-xs text-gray-500">this week</p>
            </div>
          )}
        </div>
        <CardTitle className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
          {title}
        </CardTitle>
        <CardDescription className="text-gray-600 leading-relaxed">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <Link href={href}>
          <Button className="w-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white font-medium">
            Get Started
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}