.class public final synthetic Lub2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/module/model/ReactModuleInfoProvider;


# instance fields
.field public final synthetic a:Lcom/facebook/react/module/annotations/ReactModule;

.field public final synthetic b:Lcom/facebook/react/module/model/ReactModuleInfo;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/module/annotations/ReactModule;Lcom/facebook/react/module/model/ReactModuleInfo;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lub2;->a:Lcom/facebook/react/module/annotations/ReactModule;

    .line 5
    .line 6
    iput-object p2, p0, Lub2;->b:Lcom/facebook/react/module/model/ReactModuleInfo;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final getReactModuleInfos()Ljava/util/Map;
    .locals 1

    .line 1
    iget-object v0, p0, Lub2;->a:Lcom/facebook/react/module/annotations/ReactModule;

    .line 2
    .line 3
    iget-object p0, p0, Lub2;->b:Lcom/facebook/react/module/model/ReactModuleInfo;

    .line 4
    .line 5
    invoke-static {v0, p0}, Lcom/swmansion/reanimated/ReanimatedPackage;->a(Lcom/facebook/react/module/annotations/ReactModule;Lcom/facebook/react/module/model/ReactModuleInfo;)Ljava/util/Map;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method
