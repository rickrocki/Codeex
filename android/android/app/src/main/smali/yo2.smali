.class public final synthetic Lyo2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:Ldp2;

.field public final synthetic X:Lad0;

.field public final synthetic Y:Lzo2;

.field public final synthetic Z:Lv23;


# direct methods
.method public synthetic constructor <init>(Ldp2;Lad0;Lzo2;Lv23;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lyo2;->W:Ldp2;

    .line 5
    .line 6
    iput-object p2, p0, Lyo2;->X:Lad0;

    .line 7
    .line 8
    iput-object p3, p0, Lyo2;->Y:Lzo2;

    .line 9
    .line 10
    iput-object p4, p0, Lyo2;->Z:Lv23;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 5

    .line 1
    check-cast p1, Ljava/lang/Throwable;

    .line 2
    .line 3
    instance-of v0, p1, Lcc1;

    .line 4
    .line 5
    iget-object v1, p0, Lyo2;->Y:Lzo2;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    move-object v0, p1

    .line 10
    check-cast v0, Lcc1;

    .line 11
    .line 12
    iget-byte v0, v0, Lcc1;->W:B

    .line 13
    .line 14
    const/4 v2, 0x3

    .line 15
    if-ne v0, v2, :cond_0

    .line 16
    .line 17
    iget-object p1, p0, Lyo2;->W:Ldp2;

    .line 18
    .line 19
    iget-object v0, p1, Ldp2;->X:Ly33;

    .line 20
    .line 21
    iget-object v0, v0, Ly33;->e:Ln60;

    .line 22
    .line 23
    new-instance v3, Lbp2;

    .line 24
    .line 25
    iget-object p0, p0, Lyo2;->Z:Lv23;

    .line 26
    .line 27
    const/4 v4, 0x0

    .line 28
    invoke-direct {v3, p1, p0, v1, v4}, Lbp2;-><init>(Ldp2;Lv23;Lzo2;Lq60;)V

    .line 29
    .line 30
    .line 31
    invoke-static {v0, v4, v4, v3, v2}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 32
    .line 33
    .line 34
    goto :goto_0

    .line 35
    :cond_0
    iget-object v0, v1, Lzo2;->d:Lp30;

    .line 36
    .line 37
    iget-object p0, p0, Lyo2;->X:Lad0;

    .line 38
    .line 39
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 40
    .line 41
    .line 42
    if-eqz p1, :cond_2

    .line 43
    .line 44
    instance-of p0, p1, Ljava/util/concurrent/CancellationException;

    .line 45
    .line 46
    if-eqz p0, :cond_1

    .line 47
    .line 48
    check-cast p1, Ljava/util/concurrent/CancellationException;

    .line 49
    .line 50
    invoke-virtual {v0, p1}, Loh1;->q(Ljava/lang/Throwable;)V

    .line 51
    .line 52
    .line 53
    goto :goto_0

    .line 54
    :cond_1
    invoke-virtual {v0, p1}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 55
    .line 56
    .line 57
    goto :goto_0

    .line 58
    :cond_2
    invoke-interface {p0}, Lad0;->h()Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    invoke-virtual {v0, p0}, Loh1;->T(Ljava/lang/Object;)Z

    .line 63
    .line 64
    .line 65
    :goto_0
    sget-object p0, Ln13;->a:Ln13;

    .line 66
    .line 67
    return-object p0
.end method
