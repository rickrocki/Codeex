.class public final Lsb1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lbc1;


# direct methods
.method static constructor <clinit>()V
    .locals 7

    .line 1
    sget-object v0, Ljq2;->a0:Ljq2;

    .line 2
    .line 3
    sget-object v1, Lgw1;->Y:Lgw1;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 7
    .line 8
    .line 9
    move-result-object v3

    .line 10
    sget-object v4, Lee2;->c:Lee2;

    .line 11
    .line 12
    new-instance v5, Lde2;

    .line 13
    .line 14
    const/4 v6, 0x0

    .line 15
    invoke-direct {v5, v1, v4, v6, v2}, Lde2;-><init>(Lgw1;Lee2;Lb70;I)V

    .line 16
    .line 17
    .line 18
    new-instance v1, Lgb1;

    .line 19
    .line 20
    const/4 v2, 0x1

    .line 21
    invoke-direct {v1, v2}, Lgb1;-><init>(B)V

    .line 22
    .line 23
    .line 24
    sget-object v2, Lm33;->I:Lce;

    .line 25
    .line 26
    const/4 v4, 0x4

    .line 27
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 28
    .line 29
    .line 30
    move-result-object v4

    .line 31
    iget-object v1, v1, Lgb1;->X:Lcu1;

    .line 32
    .line 33
    invoke-virtual {v1, v2, v4}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 34
    .line 35
    .line 36
    sget-object v2, Lm33;->U:Lce;

    .line 37
    .line 38
    invoke-virtual {v1, v2, v0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 39
    .line 40
    .line 41
    sget-object v0, Lrc1;->q:Lce;

    .line 42
    .line 43
    invoke-virtual {v1, v0, v3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    sget-object v0, Lrc1;->y:Lce;

    .line 47
    .line 48
    invoke-virtual {v1, v0, v5}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 49
    .line 50
    .line 51
    sget-object v0, Lbc1;->b0:Lce;

    .line 52
    .line 53
    invoke-virtual {v1, v0, v3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    sget-object v0, Lpc1;->p:Lce;

    .line 57
    .line 58
    sget-object v2, Lzi0;->d:Lzi0;

    .line 59
    .line 60
    invoke-virtual {v1, v0, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 61
    .line 62
    .line 63
    new-instance v0, Lbc1;

    .line 64
    .line 65
    invoke-static {v1}, Li02;->d(Lb50;)Li02;

    .line 66
    .line 67
    .line 68
    move-result-object v1

    .line 69
    invoke-direct {v0, v1}, Lbc1;-><init>(Li02;)V

    .line 70
    .line 71
    .line 72
    sput-object v0, Lsb1;->a:Lbc1;

    .line 73
    .line 74
    return-void
.end method
