import { useState, useEffect } from 'react';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { api } from '@/lib/api';
import { Plus, Trash2, Calendar as CalendarIcon } from 'lucide-react';

const DAYS = [
  { value: 0, label: 'Sunday' },
  { value: 1, label: 'Monday' },
  { value: 2, label: 'Tuesday' },
  { value: 3, label: 'Wednesday' },
  { value: 4, label: 'Thursday' },
  { value: 5, label: 'Friday' },
  { value: 6, label: 'Saturday' },
];

export function Dashboard() {
  const [weeklyAvailability, setWeeklyAvailability] = useState([]);
  const [dateOverrides, setDateOverrides] = useState([]);
  const [busyBlocks, setBusyBlocks] = useState([]);
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [newAvail, setNewAvail] = useState({ dayOfWeek: 1, startTime: '09:00', endTime: '17:00' });
  const [newOverride, setNewOverride] = useState({
    date: '',
    startTime: '09:00',
    endTime: '17:00',
    unavailable: false,
  });
  const [newBusy, setNewBusy] = useState({ startTime: '', endTime: '', title: '' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [availData, overridesData, busyData, meetingsData] = await Promise.all([
        api.getWeeklyAvailability(),
        api.getDateOverrides(),
        api.getBusyBlocks(),
        api.getMeetings(),
      ]);

      setWeeklyAvailability(availData.availability || []);
      setDateOverrides(overridesData.overrides || []);
      setBusyBlocks(busyData.busyBlocks || []);
      setMeetings(meetingsData.meetings || []);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddWeeklyAvailability = async (e) => {
    e.preventDefault();
    try {
      await api.createWeeklyAvailability(
        newAvail.dayOfWeek,
        newAvail.startTime,
        newAvail.endTime
      );
      await loadData();
      setNewAvail({ dayOfWeek: 1, startTime: '09:00', endTime: '17:00' });
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDeleteWeeklyAvailability = async (id) => {
    try {
      await api.deleteWeeklyAvailability(id);
      await loadData();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleAddDateOverride = async (e) => {
    e.preventDefault();
    try {
      await api.createDateOverride(
        newOverride.date,
        newOverride.unavailable ? null : newOverride.startTime,
        newOverride.unavailable ? null : newOverride.endTime,
        newOverride.unavailable
      );
      await loadData();
      setNewOverride({ date: '', startTime: '09:00', endTime: '17:00', unavailable: false });
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDeleteDateOverride = async (id) => {
    try {
      await api.deleteDateOverride(id);
      await loadData();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleAddBusyBlock = async (e) => {
    e.preventDefault();
    try {
      await api.createBusyBlock(newBusy.startTime, newBusy.endTime, newBusy.title);
      await loadData();
      setNewBusy({ startTime: '', endTime: '', title: '' });
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDeleteBusyBlock = async (id) => {
    try {
      await api.deleteBusyBlock(id);
      await loadData();
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-12">Loading...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your availability and view upcoming meetings
          </p>
        </div>

        <Tabs defaultValue="availability" className="space-y-4">
          <TabsList>
            <TabsTrigger value="availability">Availability</TabsTrigger>
            <TabsTrigger value="busy">Busy Blocks</TabsTrigger>
            <TabsTrigger value="meetings">Meetings</TabsTrigger>
          </TabsList>

          <TabsContent value="availability" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Availability</CardTitle>
                <CardDescription>
                  Set your regular weekly availability hours
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <form onSubmit={handleAddWeeklyAvailability} className="flex gap-2">
                  <select
                    value={newAvail.dayOfWeek}
                    onChange={(e) =>
                      setNewAvail({ ...newAvail, dayOfWeek: parseInt(e.target.value) })
                    }
                    className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    {DAYS.map((day) => (
                      <option key={day.value} value={day.value}>
                        {day.label}
                      </option>
                    ))}
                  </select>
                  <Input
                    type="time"
                    value={newAvail.startTime}
                    onChange={(e) => setNewAvail({ ...newAvail, startTime: e.target.value })}
                    required
                  />
                  <Input
                    type="time"
                    value={newAvail.endTime}
                    onChange={(e) => setNewAvail({ ...newAvail, endTime: e.target.value })}
                    required
                  />
                  <Button type="submit" size="icon">
                    <Plus className="h-4 w-4" />
                  </Button>
                </form>

                <div className="space-y-2">
                  {weeklyAvailability.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      No weekly availability set. Add your regular working hours.
                    </p>
                  ) : (
                    weeklyAvailability.map((avail) => (
                      <div
                        key={avail.id}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div>
                          <span className="font-medium">
                            {DAYS.find((d) => d.value === avail.dayOfWeek)?.label}
                          </span>
                          <span className="text-muted-foreground ml-2">
                            {avail.startTime} - {avail.endTime}
                          </span>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteWeeklyAvailability(avail.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Date Overrides</CardTitle>
                <CardDescription>
                  Override availability for specific dates
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <form onSubmit={handleAddDateOverride} className="space-y-2">
                  <div className="flex gap-2">
                    <Input
                      type="date"
                      value={newOverride.date}
                      onChange={(e) => setNewOverride({ ...newOverride, date: e.target.value })}
                      required
                    />
                    <label className="flex items-center gap-2 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={newOverride.unavailable}
                        onChange={(e) =>
                          setNewOverride({ ...newOverride, unavailable: e.target.checked })
                        }
                      />
                      <span className="text-sm">Unavailable all day</span>
                    </label>
                  </div>
                  {!newOverride.unavailable && (
                    <div className="flex gap-2">
                      <Input
                        type="time"
                        value={newOverride.startTime}
                        onChange={(e) =>
                          setNewOverride({ ...newOverride, startTime: e.target.value })
                        }
                      />
                      <Input
                        type="time"
                        value={newOverride.endTime}
                        onChange={(e) =>
                          setNewOverride({ ...newOverride, endTime: e.target.value })
                        }
                      />
                    </div>
                  )}
                  <Button type="submit">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Override
                  </Button>
                </form>

                <div className="space-y-2">
                  {dateOverrides.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No date overrides set.</p>
                  ) : (
                    dateOverrides.map((override) => (
                      <div
                        key={override.id}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div>
                          <span className="font-medium">{override.date}</span>
                          <span className="text-muted-foreground ml-2">
                            {override.unavailable
                              ? 'Unavailable all day'
                              : `${override.startTime} - ${override.endTime}`}
                          </span>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteDateOverride(override.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="busy" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Busy Blocks</CardTitle>
                <CardDescription>Mark specific times when you're busy</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <form onSubmit={handleAddBusyBlock} className="space-y-2">
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <Label>Start Time</Label>
                      <Input
                        type="datetime-local"
                        value={newBusy.startTime}
                        onChange={(e) => setNewBusy({ ...newBusy, startTime: e.target.value })}
                        required
                      />
                    </div>
                    <div className="flex-1">
                      <Label>End Time</Label>
                      <Input
                        type="datetime-local"
                        value={newBusy.endTime}
                        onChange={(e) => setNewBusy({ ...newBusy, endTime: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Title (optional)</Label>
                    <Input
                      type="text"
                      placeholder="e.g., Team meeting, Lunch"
                      value={newBusy.title}
                      onChange={(e) => setNewBusy({ ...newBusy, title: e.target.value })}
                    />
                  </div>
                  <Button type="submit">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Busy Block
                  </Button>
                </form>

                <div className="space-y-2">
                  {busyBlocks.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No busy blocks set.</p>
                  ) : (
                    busyBlocks.map((block) => (
                      <div
                        key={block.id}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div>
                          <div className="font-medium">{block.title || 'Busy'}</div>
                          <div className="text-sm text-muted-foreground">
                            {new Date(block.startTime).toLocaleString()} -{' '}
                            {new Date(block.endTime).toLocaleString()}
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteBusyBlock(block.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="meetings" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Meetings</CardTitle>
                <CardDescription>Your scheduled meetings</CardDescription>
              </CardHeader>
              <CardContent>
                {meetings.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No meetings scheduled. Use the Chat page to schedule a meeting.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {meetings.map((meeting) => (
                      <div key={meeting.id} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="font-medium text-lg">
                              {meeting.title || 'Meeting'}
                            </div>
                            <div className="text-sm text-muted-foreground mt-1">
                              <CalendarIcon className="inline h-4 w-4 mr-1" />
                              {new Date(meeting.startTime).toLocaleString()}
                            </div>
                            <div className="text-sm mt-2">
                              <span className="font-medium">Participants:</span>{' '}
                              {meeting.userA.email}, {meeting.userB.email}
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                              Duration: {meeting.durationMinutes} minutes
                            </div>
                          </div>
                          <div
                            className={`px-2 py-1 rounded text-xs ${
                              meeting.status === 'confirmed'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {meeting.status}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
