.class public final Lcom/margelo/nitro/camera/HybridNativeThreadFactory;
.super Lcom/margelo/nitro/camera/HybridNativeThreadFactorySpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridNativeThreadFactorySpec;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public createNativeThread(Ljava/lang/String;)Lcom/margelo/nitro/camera/HybridNativeThreadSpec;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcb1;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Lcb1;-><init>(Ljava/lang/String;)V

    .line 7
    .line 8
    .line 9
    new-instance p1, Li81;

    .line 10
    .line 11
    invoke-direct {p1, p0}, Li81;-><init>(Ljava/util/concurrent/Executor;)V

    .line 12
    .line 13
    .line 14
    return-object p1
.end method
