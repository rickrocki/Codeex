.class public final synthetic La52;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lmb;
.implements Lnz0;


# instance fields
.field public final synthetic W:Lc52;


# direct methods
.method public synthetic constructor <init>(Lc52;)V
    .locals 0

    .line 1
    iput-object p1, p0, La52;->W:Lc52;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final apply(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    check-cast p1, Ljava/lang/Void;

    .line 12
    sget-object p1, Lg52;->X:Lg52;

    iget-object p0, p0, La52;->W:Lc52;

    invoke-virtual {p0, p1}, Lc52;->b(Lg52;)V

    const/4 p0, 0x0

    return-object p0
.end method

.method public final apply(Ljava/lang/Object;)Lom1;
    .locals 0

    .line 1
    check-cast p1, Ljava/lang/Void;

    .line 2
    .line 3
    iget-object p0, p0, La52;->W:Lc52;

    .line 4
    .line 5
    iget-object p0, p0, Lc52;->d:Li52;

    .line 6
    .line 7
    invoke-virtual {p0}, Li52;->g()Lom1;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method
