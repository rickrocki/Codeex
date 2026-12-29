.class public final Lvj;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final c:Lvj;


# instance fields
.field public final a:Ljava/util/concurrent/ExecutorService;

.field public final b:Llg1;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lvj;

    .line 2
    .line 3
    invoke-direct {v0}, Lvj;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lvj;->c:Lvj;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>()V
    .locals 9

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const-string v0, "java.runtime.name"

    .line 5
    .line 6
    invoke-static {v0}, Ljava/lang/System;->getProperty(Ljava/lang/String;)Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    if-nez v0, :cond_0

    .line 11
    .line 12
    const/4 v0, 0x0

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    sget-object v1, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 15
    .line 16
    invoke-virtual {v0, v1}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    const-string v1, "android"

    .line 21
    .line 22
    invoke-virtual {v0, v1}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    :goto_0
    const/4 v1, 0x1

    .line 27
    if-nez v0, :cond_1

    .line 28
    .line 29
    invoke-static {}, Ljava/util/concurrent/Executors;->newCachedThreadPool()Ljava/util/concurrent/ExecutorService;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    goto :goto_1

    .line 34
    :cond_1
    sget-object v0, Lj5;->b:Lj5;

    .line 35
    .line 36
    new-instance v2, Ljava/util/concurrent/ThreadPoolExecutor;

    .line 37
    .line 38
    sget v3, Lj5;->c:I

    .line 39
    .line 40
    sget v4, Lj5;->d:I

    .line 41
    .line 42
    new-instance v8, Ljava/util/concurrent/LinkedBlockingQueue;

    .line 43
    .line 44
    invoke-direct {v8}, Ljava/util/concurrent/LinkedBlockingQueue;-><init>()V

    .line 45
    .line 46
    .line 47
    const-wide/16 v5, 0x1

    .line 48
    .line 49
    sget-object v7, Ljava/util/concurrent/TimeUnit;->SECONDS:Ljava/util/concurrent/TimeUnit;

    .line 50
    .line 51
    invoke-direct/range {v2 .. v8}, Ljava/util/concurrent/ThreadPoolExecutor;-><init>(IIJLjava/util/concurrent/TimeUnit;Ljava/util/concurrent/BlockingQueue;)V

    .line 52
    .line 53
    .line 54
    invoke-virtual {v2, v1}, Ljava/util/concurrent/ThreadPoolExecutor;->allowCoreThreadTimeOut(Z)V

    .line 55
    .line 56
    .line 57
    move-object v0, v2

    .line 58
    :goto_1
    iput-object v0, p0, Lvj;->a:Ljava/util/concurrent/ExecutorService;

    .line 59
    .line 60
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadScheduledExecutor()Ljava/util/concurrent/ScheduledExecutorService;

    .line 61
    .line 62
    .line 63
    new-instance v0, Llg1;

    .line 64
    .line 65
    invoke-direct {v0, v1}, Llg1;-><init>(B)V

    .line 66
    .line 67
    .line 68
    new-instance v1, Ljava/lang/ThreadLocal;

    .line 69
    .line 70
    invoke-direct {v1}, Ljava/lang/ThreadLocal;-><init>()V

    .line 71
    .line 72
    .line 73
    iput-object v1, v0, Llg1;->X:Ljava/lang/Object;

    .line 74
    .line 75
    iput-object v0, p0, Lvj;->b:Llg1;

    .line 76
    .line 77
    return-void
.end method
