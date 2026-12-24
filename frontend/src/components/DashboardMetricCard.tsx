import { v4 as uuid } from 'uuid';//a string uuid()

//enum is non-erasable syntax - in config we have erasableSyntaxOnly
//anything used as type should be erased
const MetricType = {
    NORMAL:"normal",
    GREEN:"green",
    YELLOW:"yellow",
    RED:"red"
} as const;//specific values(read only)-in terms of type not any value type(string) but value itself
type MetricType = (typeof MetricType)[keyof typeof MetricType];//new among type names
//keyof typeof MetricType -> "NORMAL" | "GREEN" | "YELLOW" | "RED"
//B=typeof MetricType -> {readonly NORMAL: "normal"; readonly GREEN: "green"; readonly YELLOW: "yellow"; readonly RED: "red";}
//type MetricType(inference): hence B["NORMAL" | "GREEN" | "YELLOW" | "RED"] -> "normal" | "green" | "yellow" | "red"

////destructured props need a single type annotation on the whole object
export default function DashboardMetricCard({ title,metricCards,buttons }:{ title:string ,metricCards:{title:string,value:number,type:MetricType}[] ,buttons:string[] }){
    
    return (
    <div>
       <p>{title}</p>
        {
            metricCards.map((card)=>(
                <div className={card.type} key={uuid()}>
                    <p>{card.title}</p>
                    <p>{card.value}</p>
                </div>
            ))
        }
        {
            buttons.map((button)=>(
                <button key={uuid()}>{button}</button>
            ))
        }
    </div>
  );
}
//here assign dutyMetric or not class

//state passing as prop need context nor normal info pass 