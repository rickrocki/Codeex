.class public final Lq42;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lu42;


# direct methods
.method static constructor <clinit>()V
    .locals 5

    .line 1
    sget-object v0, Lgw1;->Y:Lgw1;

    .line 2
    .line 3
    sget-object v1, Lee2;->c:Lee2;

    .line 4
    .line 5
    new-instance v2, Lde2;

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    const/4 v4, 0x0

    .line 9
    invoke-direct {v2, v0, v1, v3, v4}, Lde2;-><init>(Lgw1;Lee2;Lb70;I)V

    .line 10
    .line 11
    .line 12
    new-instance v0, Lgb1;

    .line 13
    .line 14
    const/4 v1, 0x2

    .line 15
    invoke-direct {v0, v1}, Lgb1;-><init>(B)V

    .line 16
    .line 17
    .line 18
    sget-object v3, Lm33;->I:Lce;

    .line 19
    .line 20
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    iget-object v0, v0, Lgb1;->X:Lcu1;

    .line 25
    .line 26
    invoke-virtual {v0, v3, v1}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 27
    .line 28
    .line 29
    sget-object v1, Lrc1;->q:Lce;

    .line 30
    .line 31
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 32
    .line 33
    .line 34
    move-result-object v3

    .line 35
    invoke-virtual {v0, v1, v3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 36
    .line 37
    .line 38
    sget-object v1, Lrc1;->y:Lce;

    .line 39
    .line 40
    invoke-virtual {v0, v1, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 41
    .line 42
    .line 43
    sget-object v1, Lm33;->O:Lce;

    .line 44
    .line 45
    sget-object v2, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 46
    .line 47
    invoke-virtual {v0, v1, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    sget-object v1, Lpc1;->p:Lce;

    .line 51
    .line 52
    sget-object v2, Lzi0;->c:Lzi0;

    .line 53
    .line 54
    invoke-virtual {v0, v1, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 55
    .line 56
    .line 57
    new-instance v1, Lu42;

    .line 58
    .line 59
    invoke-static {v0}, Li02;->d(Lb50;)Li02;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    invoke-direct {v1, v0}, Lu42;-><init>(Li02;)V

    .line 64
    .line 65
    .line 66
    sput-object v1, Lq42;->a:Lu42;

    .line 67
    .line 68
    return-void
.end method
