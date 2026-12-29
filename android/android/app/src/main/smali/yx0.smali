.class public final Lyx0;
.super Lg8;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lm02;


# instance fields
.field public final synthetic c:Lby0;


# direct methods
.method public constructor <init>(Lby0;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lyx0;->c:Lby0;

    .line 2
    .line 3
    invoke-direct {p0}, Lg8;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final g(Ljava/lang/Object;)V
    .locals 5

    .line 1
    sget-object v0, Lay0;->Z:Lay0;

    .line 2
    .line 3
    iget-object v1, p0, Lg8;->b:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v1, Lp30;

    .line 6
    .line 7
    new-instance v2, Ls02;

    .line 8
    .line 9
    invoke-direct {v2, p1}, Ls02;-><init>(Ljava/lang/Object;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v1, v2}, Loh1;->T(Ljava/lang/Object;)Z

    .line 13
    .line 14
    .line 15
    iget-object p0, p0, Lyx0;->c:Lby0;

    .line 16
    .line 17
    iget-object p1, p0, Lby0;->h:Lyb;

    .line 18
    .line 19
    :cond_0
    iget-object v1, p1, Lyb;->a:Ljava/lang/Object;

    .line 20
    .line 21
    move-object v2, v1

    .line 22
    check-cast v2, Lay0;

    .line 23
    .line 24
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 25
    .line 26
    .line 27
    move-result v3

    .line 28
    if-eqz v3, :cond_2

    .line 29
    .line 30
    const/4 v4, 0x2

    .line 31
    if-ne v3, v4, :cond_1

    .line 32
    .line 33
    move-object v2, v0

    .line 34
    goto :goto_0

    .line 35
    :cond_1
    const-string p1, "! State is "

    .line 36
    .line 37
    const-string v0, " "

    .line 38
    .line 39
    const-string v1, "Unexpected frame state for "

    .line 40
    .line 41
    invoke-static {v1, p0, p1, v2, v0}, Lkk;->o(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    return-void

    .line 45
    :cond_2
    sget-object v2, Lay0;->X:Lay0;

    .line 46
    .line 47
    :goto_0
    invoke-virtual {p1, v1, v2}, Lyb;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    move-result v1

    .line 51
    if-eqz v1, :cond_0

    .line 52
    .line 53
    iget-object p1, p0, Lby0;->j:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 54
    .line 55
    invoke-virtual {p1}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 56
    .line 57
    .line 58
    move-result-object p1

    .line 59
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 60
    .line 61
    .line 62
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 63
    .line 64
    .line 65
    move-result v1

    .line 66
    if-nez v1, :cond_4

    .line 67
    .line 68
    if-ne v2, v0, :cond_3

    .line 69
    .line 70
    iget-object p0, p0, Lby0;->j:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 71
    .line 72
    invoke-virtual {p0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 73
    .line 74
    .line 75
    move-result-object p0

    .line 76
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 77
    .line 78
    .line 79
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 80
    .line 81
    .line 82
    move-result p1

    .line 83
    if-eqz p1, :cond_3

    .line 84
    .line 85
    invoke-static {p0}, Lo50;->k(Ljava/util/Iterator;)Ljava/lang/ClassCastException;

    .line 86
    .line 87
    .line 88
    move-result-object p0

    .line 89
    throw p0

    .line 90
    :cond_3
    return-void

    .line 91
    :cond_4
    invoke-static {p1}, Lo50;->k(Ljava/util/Iterator;)Ljava/lang/ClassCastException;

    .line 92
    .line 93
    .line 94
    move-result-object p0

    .line 95
    throw p0
.end method
