
class BasicPackage extends Cable {
    private double price;

    public double getPrice() {
        return super.getPrice() + price;
    }
}

class ExtendedPackage extends BasicPackage {
    private double price;
    private int numOfChannels;
    private String[] namesOfChannels;

    public double getPrice() {
        return super.getPrice() + price * numOfChannels;
    }
}

class Phone extends Cable {
    private double price;
    private int numberOfCalls;

    public double getPrice() {
        return super.getPrice() + price * numberOfCalls;
    }
}

class Triple extends Cable {
    private Cable pack;
    private Phone phone;
    private double priceOfInternet;

    public double getPrice() {
        return 0.9 * (pack.getPrice() + phone.getPrice() + priceOfInternet);
    }
}

class Client {
    private String nameClient;
    private Cable cable;

    public double getPrice() {
        return cable.getPrice();
    }
}

class Company {
    private Client[] clients = new Client[1000];
    private int numClients;

    public void printSportClients() {
        for (int i = 0; i < numClients; i++) {
            Cable c = clients[i].getCable();
            if (c instanceof Triple)
                c = ((Triple) c).getPackage();
            if (c instanceof ExtendedPackage) {
                ExtendedPackage e = (ExtendedPackage) c;
                for (int j = 0; j < e.getNumOfChannels(); j++)
                    if (e.getNamesOfChannels()[j].equals("sport")) {
                        System.out.println(clients[i].getNameClient());
                        break;
                    }
            }
        }
    }

    public int countBasicCustomers() {
        int count = 0;
        for (int i = 0; i < numClients; i++)
            if (clients[i].getCable().getClass().getSimpleName().equals("BasicPackage"))
                count++;
        return count;
    }
}
