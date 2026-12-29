.class public final Lcom/margelo/nitro/camera/Func_void_double_cxx;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/margelo/nitro/camera/Func_void_double;


# instance fields
.field private final mHybridData:Lcom/facebook/jni/HybridData;


# direct methods
.method private constructor <init>(Lcom/facebook/jni/HybridData;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/margelo/nitro/camera/Func_void_double_cxx;->mHybridData:Lcom/facebook/jni/HybridData;

    .line 5
    .line 6
    return-void
.end method

.method private final native invoke_cxx(D)V
.end method


# virtual methods
.method public bridge synthetic invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    check-cast p1, Ljava/lang/Number;

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Number;->doubleValue()D

    .line 4
    .line 5
    .line 6
    move-result-wide v0

    .line 7
    invoke-virtual {p0, v0, v1}, Lcom/margelo/nitro/camera/Func_void_double_cxx;->invoke(D)V

    .line 8
    .line 9
    .line 10
    sget-object p0, Ln13;->a:Ln13;

    .line 11
    .line 12
    return-object p0
.end method

.method public invoke(D)V
    .locals 0

    .line 13
    invoke-direct {p0, p1, p2}, Lcom/margelo/nitro/camera/Func_void_double_cxx;->invoke_cxx(D)V

    return-void
.end method
