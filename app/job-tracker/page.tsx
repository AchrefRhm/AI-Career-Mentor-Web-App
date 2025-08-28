'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { 
  Plus, 
  Building2, 
  Calendar, 
  DollarSign, 
  MapPin, 
  Clock, 
  TrendingUp, 
  CheckCircle, 
  XCircle,
  AlertCircle,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';

interface JobApplication {
  id: string;
  company: string;
  position: string;
  location: string;
  salary: string;
  status: 'applied' | 'interviewing' | 'offer' | 'rejected';
  appliedDate: string;
  notes: string;
  jobUrl?: string;
}

export default function JobTracker() {
  const [applications, setApplications] = useState<JobApplication[]>([
    {
      id: '1',
      company: 'TechCorp Inc.',
      position: 'Senior Software Engineer',
      location: 'San Francisco, CA',
      salary: '$120,000 - $150,000',
      status: 'interviewing',
      appliedDate: '2024-01-15',
      notes: 'Technical interview scheduled for next week. Need to prepare system design questions.',
      jobUrl: 'https://example.com/job1'
    },
    {
      id: '2',
      company: 'StartupXYZ',
      position: 'Full Stack Developer',
      location: 'Remote',
      salary: '$90,000 - $110,000',
      status: 'applied',
      appliedDate: '2024-01-10',
      notes: 'Promising startup in the fintech space. Waiting for initial response.',
    },
    {
      id: '3',
      company: 'Global Systems',
      position: 'Frontend Developer',
      location: 'New York, NY',
      salary: '$100,000 - $130,000',
      status: 'offer',
      appliedDate: '2024-01-05',
      notes: 'Received offer! Need to negotiate salary and review benefits package.',
    }
  ]);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newApplication, setNewApplication] = useState<Partial<JobApplication>>({
    company: '',
    position: '',
    location: '',
    salary: '',
    status: 'applied',
    notes: '',
    jobUrl: ''
  });

  const statusColors = {
    applied: 'bg-blue-100 text-blue-800',
    interviewing: 'bg-yellow-100 text-yellow-800',
    offer: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800'
  };

  const statusIcons = {
    applied: Clock,
    interviewing: AlertCircle,
    offer: CheckCircle,
    rejected: XCircle
  };

  const addApplication = () => {
    if (!newApplication.company || !newApplication.position) return;

    const application: JobApplication = {
      id: Date.now().toString(),
      company: newApplication.company,
      position: newApplication.position,
      location: newApplication.location || '',
      salary: newApplication.salary || '',
      status: newApplication.status as JobApplication['status'] || 'applied',
      appliedDate: new Date().toISOString().split('T')[0],
      notes: newApplication.notes || '',
      jobUrl: newApplication.jobUrl || ''
    };

    setApplications([application, ...applications]);
    setNewApplication({
      company: '',
      position: '',
      location: '',
      salary: '',
      status: 'applied',
      notes: '',
      jobUrl: ''
    });
    setIsAddDialogOpen(false);
  };

  const updateApplicationStatus = (id: string, newStatus: JobApplication['status']) => {
    setApplications(applications.map(app => 
      app.id === id ? { ...app, status: newStatus } : app
    ));
  };

  const deleteApplication = (id: string) => {
    setApplications(applications.filter(app => app.id !== id));
  };

  const stats = {
    total: applications.length,
    applied: applications.filter(app => app.status === 'applied').length,
    interviewing: applications.filter(app => app.status === 'interviewing').length,
    offers: applications.filter(app => app.status === 'offer').length,
    rejected: applications.filter(app => app.status === 'rejected').length
  };

  const responseRate = stats.total > 0 ? Math.round(((stats.interviewing + stats.offers) / stats.total) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-violet-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Job Application
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent"> Tracker</span>
            </h1>
            <p className="text-lg text-gray-600">
              Organize and track your job applications with detailed analytics and insights.
            </p>
          </div>
          
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700">
                <Plus className="mr-2 h-4 w-4" />
                Add Application
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Add New Job Application</DialogTitle>
                <DialogDescription>
                  Track a new job application with all relevant details.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="company">Company *</Label>
                    <Input
                      id="company"
                      value={newApplication.company || ''}
                      onChange={(e) => setNewApplication({...newApplication, company: e.target.value})}
                      placeholder="e.g. Google"
                    />
                  </div>
                  <div>
                    <Label htmlFor="position">Position *</Label>
                    <Input
                      id="position"
                      value={newApplication.position || ''}
                      onChange={(e) => setNewApplication({...newApplication, position: e.target.value})}
                      placeholder="e.g. Software Engineer"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={newApplication.location || ''}
                      onChange={(e) => setNewApplication({...newApplication, location: e.target.value})}
                      placeholder="e.g. San Francisco, CA"
                    />
                  </div>
                  <div>
                    <Label htmlFor="salary">Salary Range</Label>
                    <Input
                      id="salary"
                      value={newApplication.salary || ''}
                      onChange={(e) => setNewApplication({...newApplication, salary: e.target.value})}
                      placeholder="e.g. $100,000 - $120,000"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={newApplication.status}
                    onValueChange={(value) => setNewApplication({...newApplication, status: value as JobApplication['status']})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="applied">Applied</SelectItem>
                      <SelectItem value="interviewing">Interviewing</SelectItem>
                      <SelectItem value="offer">Offer</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="jobUrl">Job URL</Label>
                  <Input
                    id="jobUrl"
                    value={newApplication.jobUrl || ''}
                    onChange={(e) => setNewApplication({...newApplication, jobUrl: e.target.value})}
                    placeholder="https://..."
                  />
                </div>

                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    value={newApplication.notes || ''}
                    onChange={(e) => setNewApplication({...newApplication, notes: e.target.value})}
                    placeholder="Add any relevant notes, interview dates, or requirements..."
                    rows={3}
                  />
                </div>

                <Button
                  onClick={addApplication}
                  disabled={!newApplication.company || !newApplication.position}
                  className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
                >
                  Add Application
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Applications</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                </div>
                <Building2 className="h-8 w-8 text-gray-400" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Applied</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.applied}</p>
                </div>
                <Clock className="h-8 w-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Interviewing</p>
                  <p className="text-2xl font-bold text-yellow-600">{stats.interviewing}</p>
                </div>
                <AlertCircle className="h-8 w-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Offers</p>
                  <p className="text-2xl font-bold text-green-600">{stats.offers}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Response Rate</p>
                  <p className="text-2xl font-bold text-purple-600">{responseRate}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Applications List */}
        <Card>
          <CardHeader>
            <CardTitle>Your Job Applications</CardTitle>
            <CardDescription>
              Track the status and progress of all your job applications in one place.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {applications.length === 0 ? (
              <div className="text-center py-12">
                <Building2 className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Applications Yet</h3>
                <p className="text-gray-600 mb-4">
                  Start tracking your job applications to get insights into your job search progress.
                </p>
                <Button
                  onClick={() => setIsAddDialogOpen(true)}
                  className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Your First Application
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {applications.map((app) => {
                  const StatusIcon = statusIcons[app.status];
                  return (
                    <div key={app.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-gray-900">{app.position}</h3>
                            <Badge className={statusColors[app.status]}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                            <div className="flex items-center">
                              <Building2 className="w-4 h-4 mr-1" />
                              {app.company}
                            </div>
                            {app.location && (
                              <div className="flex items-center">
                                <MapPin className="w-4 h-4 mr-1" />
                                {app.location}
                              </div>
                            )}
                            {app.salary && (
                              <div className="flex items-center">
                                <DollarSign className="w-4 h-4 mr-1" />
                                {app.salary}
                              </div>
                            )}
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              Applied {new Date(app.appliedDate).toLocaleDateString()}
                            </div>
                          </div>
                          {app.notes && (
                            <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded">{app.notes}</p>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-2 ml-4">
                          <Select
                            value={app.status}
                            onValueChange={(value) => updateApplicationStatus(app.id, value as JobApplication['status'])}
                          >
                            <SelectTrigger className="w-[130px]">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="applied">Applied</SelectItem>
                              <SelectItem value="interviewing">Interviewing</SelectItem>
                              <SelectItem value="offer">Offer</SelectItem>
                              <SelectItem value="rejected">Rejected</SelectItem>
                            </SelectContent>
                          </Select>
                          
                          {app.jobUrl && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => window.open(app.jobUrl, '_blank')}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          )}
                          
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => deleteApplication(app.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}