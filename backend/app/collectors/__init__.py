from app.collectors.base import BaseCollector
from app.collectors.ssc import SSCCollector
from app.collectors.railway import RailwayCollector
from app.collectors.upsc import UPSCCollector
from app.collectors.banking import BankingCollector
from app.collectors.state_psc import StatePSCCollector

REGISTERED_COLLECTORS = {
    "ssc": SSCCollector(),
    "railway": RailwayCollector(),
    "upsc": UPSCCollector(),
    "banking": BankingCollector(),
    "state_psc": StatePSCCollector(),
}

__all__ = [
    "BaseCollector",
    "SSCCollector",
    "RailwayCollector",
    "UPSCCollector",
    "BankingCollector",
    "StatePSCCollector",
    "REGISTERED_COLLECTORS",
]
