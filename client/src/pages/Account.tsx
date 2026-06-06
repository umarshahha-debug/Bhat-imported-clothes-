import { useAuth } from "@/_core/hooks/useAuth";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Package, MapPin, LogOut } from "lucide-react";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";

export default function Account() {
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white pb-20 md:pb-0">
        <Header />
        <div className="container mx-auto px-4 py-12">
          <Card className="max-w-md mx-auto p-8 text-center">
            <h1 className="text-2xl font-bold mb-4">Sign In Required</h1>
            <p className="text-muted-foreground mb-6">
              Please sign in to view your account
            </p>
            <Button asChild className="w-full">
              <a href={getLoginUrl()}>Sign In</a>
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="min-h-screen bg-white pb-20 md:pb-0">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <Card className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-800 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {user?.name?.[0]?.toUpperCase() || "U"}
                </div>
                <div>
                  <p className="font-semibold">{user?.name || "User"}</p>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                </div>
              </div>

              <nav className="space-y-2">
                <Link href="/account">
                  <a className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-secondary transition-colors">
                    <User size={18} />
                    Profile
                  </a>
                </Link>
                <Link href="/orders">
                  <a className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-secondary transition-colors">
                    <Package size={18} />
                    Orders
                  </a>
                </Link>
                <Link href="/addresses">
                  <a className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-secondary transition-colors">
                    <MapPin size={18} />
                    Addresses
                  </a>
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-secondary transition-colors text-destructive"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </nav>
            </Card>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3">
            <Tabs defaultValue="profile" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="orders">Orders</TabsTrigger>
                <TabsTrigger value="addresses">Addresses</TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile">
                <Card className="p-8">
                  <h2 className="text-2xl font-bold mb-6">Profile Information</h2>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Full Name
                        </label>
                        <Input
                          type="text"
                          defaultValue={user?.name || ""}
                          disabled
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Email
                        </label>
                        <Input
                          type="email"
                          defaultValue={user?.email || ""}
                          disabled
                        />
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Profile information is managed through your Manus account
                    </div>
                  </form>
                </Card>
              </TabsContent>

              {/* Orders Tab */}
              <TabsContent value="orders">
                <Card className="p-8">
                  <h2 className="text-2xl font-bold mb-6">Order History</h2>
                  <div className="text-center py-12">
                    <Package size={48} className="mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground">
                      You haven't placed any orders yet
                    </p>
                  </div>
                </Card>
              </TabsContent>

              {/* Addresses Tab */}
              <TabsContent value="addresses">
                <Card className="p-8">
                  <h2 className="text-2xl font-bold mb-6">Saved Addresses</h2>
                  <div className="text-center py-12">
                    <MapPin size={48} className="mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground mb-6">
                      No saved addresses yet
                    </p>
                    <Button>Add New Address</Button>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
