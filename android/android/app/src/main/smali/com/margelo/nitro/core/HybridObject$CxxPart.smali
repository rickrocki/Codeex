.class public Lcom/margelo/nitro/core/HybridObject$CxxPart;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/margelo/nitro/core/HybridObject;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0xc
    name = "CxxPart"
.end annotation


# instance fields
.field private final javaPart:Lcom/margelo/nitro/core/HybridObject;

.field private mHybridData:Lcom/facebook/jni/HybridData;


# direct methods
.method public constructor <init>(Lcom/margelo/nitro/core/HybridObject;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/margelo/nitro/core/HybridObject$CxxPart;->javaPart:Lcom/margelo/nitro/core/HybridObject;

    .line 8
    .line 9
    invoke-virtual {p0}, Lcom/margelo/nitro/core/HybridObject$CxxPart;->initHybrid()Lcom/facebook/jni/HybridData;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    iput-object p1, p0, Lcom/margelo/nitro/core/HybridObject$CxxPart;->mHybridData:Lcom/facebook/jni/HybridData;

    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final destroy()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/core/HybridObject$CxxPart;->mHybridData:Lcom/facebook/jni/HybridData;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/facebook/jni/HybridData;->resetNative()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final getJavaPart()Lcom/margelo/nitro/core/HybridObject;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/core/HybridObject$CxxPart;->javaPart:Lcom/margelo/nitro/core/HybridObject;

    .line 2
    .line 3
    return-object p0
.end method

.method public native initHybrid()Lcom/facebook/jni/HybridData;
    .annotation build Ldalvik/annotation/optimization/FastNative;
    .end annotation
.end method
