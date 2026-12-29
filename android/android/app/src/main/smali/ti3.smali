.class public abstract Lti3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lhw1;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lhw1;

    .line 2
    .line 3
    const/16 v1, 0x14

    .line 4
    .line 5
    invoke-direct {v0, v1}, Lhw1;-><init>(B)V

    .line 6
    .line 7
    .line 8
    sput-object v0, Lti3;->a:Lhw1;

    .line 9
    .line 10
    return-void
.end method

.method public static final a(Lom1;Lht2;)Ljava/lang/Object;
    .locals 2

    .line 1
    :try_start_0
    invoke-interface {p0}, Ljava/util/concurrent/Future;->isDone()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-static {p0}, Ln0;->f(Ljava/util/concurrent/Future;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0
    :try_end_0
    .catch Ljava/util/concurrent/ExecutionException; {:try_start_0 .. :try_end_0} :catch_0

    .line 11
    return-object p0

    .line 12
    :cond_0
    new-instance v0, Lzw;

    .line 13
    .line 14
    invoke-static {p1}, Lvh3;->b(Lq60;)Lq60;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    const/4 v1, 0x1

    .line 19
    invoke-direct {v0, v1, p1}, Lzw;-><init>(ILq60;)V

    .line 20
    .line 21
    .line 22
    new-instance p1, Lvz0;

    .line 23
    .line 24
    invoke-direct {p1, p0, v0}, Lvz0;-><init>(Lom1;Lzw;)V

    .line 25
    .line 26
    .line 27
    sget-object v1, Lhf0;->W:Lhf0;

    .line 28
    .line 29
    invoke-interface {p0, p1, v1}, Lom1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 30
    .line 31
    .line 32
    new-instance p1, Lrc0;

    .line 33
    .line 34
    const/4 v1, 0x3

    .line 35
    invoke-direct {p1, p0, v1}, Lrc0;-><init>(Ljava/lang/Object;B)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {v0, p1}, Lzw;->v(Lkotlin/jvm/functions/Function1;)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {v0}, Lzw;->r()Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    return-object p0

    .line 46
    :catch_0
    move-exception p0

    .line 47
    invoke-virtual {p0}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    if-eqz p0, :cond_1

    .line 52
    .line 53
    throw p0

    .line 54
    :cond_1
    new-instance p0, Lbk1;

    .line 55
    .line 56
    invoke-direct {p0}, Ljava/lang/NullPointerException;-><init>()V

    .line 57
    .line 58
    .line 59
    const-class p1, Lag1;

    .line 60
    .line 61
    invoke-virtual {p1}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object p1

    .line 65
    invoke-static {p0, p1}, Lag1;->i(Ljava/lang/RuntimeException;Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    throw p0
.end method
