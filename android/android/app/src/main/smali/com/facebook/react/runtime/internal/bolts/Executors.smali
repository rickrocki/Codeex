.class public final Lcom/facebook/react/runtime/internal/bolts/Executors;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/runtime/internal/bolts/Executors$ImmediateExecutor;,
        Lcom/facebook/react/runtime/internal/bolts/Executors$UIThreadExecutor;
    }
.end annotation


# static fields
.field public static final IMMEDIATE:Ljava/util/concurrent/Executor;

.field public static final INSTANCE:Lcom/facebook/react/runtime/internal/bolts/Executors;

.field public static final UI_THREAD:Ljava/util/concurrent/Executor;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/runtime/internal/bolts/Executors;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/runtime/internal/bolts/Executors;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/runtime/internal/bolts/Executors;->INSTANCE:Lcom/facebook/react/runtime/internal/bolts/Executors;

    .line 7
    .line 8
    new-instance v0, Lcom/facebook/react/runtime/internal/bolts/Executors$UIThreadExecutor;

    .line 9
    .line 10
    invoke-direct {v0}, Lcom/facebook/react/runtime/internal/bolts/Executors$UIThreadExecutor;-><init>()V

    .line 11
    .line 12
    .line 13
    sput-object v0, Lcom/facebook/react/runtime/internal/bolts/Executors;->UI_THREAD:Ljava/util/concurrent/Executor;

    .line 14
    .line 15
    new-instance v0, Lcom/facebook/react/runtime/internal/bolts/Executors$ImmediateExecutor;

    .line 16
    .line 17
    invoke-direct {v0}, Lcom/facebook/react/runtime/internal/bolts/Executors$ImmediateExecutor;-><init>()V

    .line 18
    .line 19
    .line 20
    sput-object v0, Lcom/facebook/react/runtime/internal/bolts/Executors;->IMMEDIATE:Ljava/util/concurrent/Executor;

    .line 21
    .line 22
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method
