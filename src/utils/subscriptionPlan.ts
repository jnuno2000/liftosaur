import { ISubscription } from "../types";
import { IIapActiveSubscription } from "./iapAdapter";
import { Subscriptions_hasSubscription } from "./subscriptions";

export type ISubscriptionPlanState =
  | "none"
  | "loading"
  | "subscriber"
  | "cancelled"
  | "lifetime"
  | "freeaccess"
  | "premium"
  | "otherstore";

export type ISubscriptionPlanKind = "monthly" | "yearly";

export interface IDerivedSubscriptionPlan {
  state: ISubscriptionPlanState;
  plan?: ISubscriptionPlanKind;
  expirationDate?: number;
  autoRenew?: boolean;
  // Set when the user has queued a switch to a different plan that takes effect at expirationDate.
  pendingPlan?: ISubscriptionPlanKind;
  // For state "otherstore": the store the subscription must be managed on (it was bought on the other platform).
  managedOn?: "apple" | "google";
}

export function SubscriptionPlan_planFromProductId(productId: string): ISubscriptionPlanKind | undefined {
  if (productId.indexOf("year") !== -1) {
    return "yearly";
  }
  if (productId.indexOf("mont") !== -1) {
    return "monthly";
  }
  return undefined;
}

export function SubscriptionPlan_derive(_args: {
  subscription: ISubscription;
  status?: IIapActiveSubscription[];
  ownedLifetime?: boolean;
  isNative: boolean;
  isIos?: boolean;
}): IDerivedSubscriptionPlan {
  return { state: "lifetime" };
}
