import { useState, useEffect } from 'react';
import { Layout } from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { api } from '@/lib/api';
import { FileText, Search } from 'lucide-react';

export function Logs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    try {
      const data = await api.getLogs();
      setLogs(data.logs || []);
    } catch (error) {
      console.error('Error loading logs:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredLogs = logs.filter((log) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      log.type.toLowerCase().includes(searchLower) ||
      log.tool?.toLowerCase().includes(searchLower) ||
      log.message?.toLowerCase().includes(searchLower) ||
      log.input?.toLowerCase().includes(searchLower) ||
      log.output?.toLowerCase().includes(searchLower)
    );
  });

  const getLogTypeColor = (type) => {
    switch (type) {
      case 'tool_call':
        return 'bg-blue-100 text-blue-800';
      case 'agent_response':
        return 'bg-green-100 text-green-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatJson = (jsonString) => {
    try {
      const obj = JSON.parse(jsonString);
      return JSON.stringify(obj, null, 2);
    } catch {
      return jsonString;
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-12">Loading logs...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Activity Logs</h1>
          <p className="text-muted-foreground">View agent tool calls and scheduling decisions</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Search Logs</CardTitle>
            <CardDescription>Filter logs by type, tool, or content</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {filteredLogs.length === 0 ? (
            <Card>
              <CardContent className="py-12">
                <div className="text-center text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p>No logs found</p>
                  {searchTerm && <p className="text-sm mt-2">Try a different search term</p>}
                </div>
              </CardContent>
            </Card>
          ) : (
            filteredLogs.map((log) => (
              <Card key={log.id}>
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${getLogTypeColor(log.type)}`}
                        >
                          {log.type}
                        </span>
                        {log.tool && (
                          <span className="px-2 py-1 rounded text-xs font-medium bg-purple-100 text-purple-800">
                            {log.tool}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {new Date(log.timestamp).toLocaleString()}
                      </span>
                    </div>

                    {log.message && (
                      <div className="text-sm">
                        <Label className="text-xs text-muted-foreground">Message</Label>
                        <p className="mt-1 whitespace-pre-wrap">{log.message}</p>
                      </div>
                    )}

                    {log.input && (
                      <div className="text-sm">
                        <Label className="text-xs text-muted-foreground">Input</Label>
                        <pre className="mt-1 bg-muted p-3 rounded text-xs overflow-x-auto">
                          {formatJson(log.input)}
                        </pre>
                      </div>
                    )}

                    {log.output && (
                      <div className="text-sm">
                        <Label className="text-xs text-muted-foreground">Output</Label>
                        <pre className="mt-1 bg-muted p-3 rounded text-xs overflow-x-auto">
                          {formatJson(log.output)}
                        </pre>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {filteredLogs.length > 0 && (
          <div className="text-center text-sm text-muted-foreground">
            Showing {filteredLogs.length} of {logs.length} logs
          </div>
        )}
      </div>
    </Layout>
  );
}
