import { Routes, Route } from 'react-router-dom';
import DashBoard from "@/components/DashBoard";
import Survey from "@/components/Survey";
import TariffGroup from "@/components/Tariff-Group";
import Tariff from "@/components/Tariff";
import UserGroup from "@/components/UserGroup";
import User from "@/components/User";
import SettingRepair from "@/components/Setting-Repair";
import SettingCom from "@/components/Setting-Com";
import SettingOpr from "@/components/Setting-Opr";
import Repair from "@/components/Repair";
import ShippingLine from "@/components/Shipping-Line";
import ContainerRepair from "@/components/Container-Repair";
import ExchangeRate from "@/components/ExchangeRate";

function RouteComponent() {
    return (
            <Routes>
                 <Route path={'/'} element={<DashBoard />}/>
                 <Route path={'/dashboard'} element={<DashBoard />}/>
                 <Route path={'/Survey'} element={<Survey />}/>
                 <Route path={'/tariff-group'} element={<TariffGroup />}/>
                 <Route path={'/tariff'} element={<Tariff />}/>
                 <Route path={'/user-group'} element={<UserGroup />}/>
                 <Route path={'/user'} element={<User />}/>
                 <Route path={'/setting-repair'} element={<SettingRepair />}/>
                 <Route path={'/setting-com'} element={<SettingCom />}/>
                 <Route path={'/shipping-line'} element={<ShippingLine />}/>
                 <Route path={'/container-repair'} element={<ContainerRepair />}/>
                 <Route path={'/repair'} element={<Repair />}/>
                 <Route path={'/setting-opr'} element={<SettingOpr />}/>
                 <Route path={'/exchangerate'} element={<ExchangeRate />}/>    
            </Routes>
        
    )
}

export default RouteComponent;  