.class public final Lqu1;
.super Li70;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lpd0;


# instance fields
.field public final synthetic Y:Lpd0;

.field public final Z:Li70;

.field public final a0:Ljava/lang/String;


# direct methods
.method public constructor <init>(Li70;Ljava/lang/String;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Li70;-><init>()V

    .line 2
    .line 3
    .line 4
    instance-of v0, p1, Lpd0;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    move-object v0, p1

    .line 9
    check-cast v0, Lpd0;

    .line 10
    .line 11
    goto :goto_0

    .line 12
    :cond_0
    const/4 v0, 0x0

    .line 13
    :goto_0
    if-nez v0, :cond_1

    .line 14
    .line 15
    sget-object v0, Ltb0;->a:Lpd0;

    .line 16
    .line 17
    :cond_1
    iput-object v0, p0, Lqu1;->Y:Lpd0;

    .line 18
    .line 19
    iput-object p1, p0, Lqu1;->Z:Li70;

    .line 20
    .line 21
    iput-object p2, p0, Lqu1;->a0:Ljava/lang/String;

    .line 22
    .line 23
    return-void
.end method


# virtual methods
.method public final N(Lg70;Ljava/lang/Runnable;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lqu1;->Z:Li70;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Li70;->N(Lg70;Ljava/lang/Runnable;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final R(Lg70;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lqu1;->Z:Li70;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Li70;->R(Lg70;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lqu1;->a0:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final v(JLjava/lang/Runnable;Lg70;)Lpg0;
    .locals 0

    .line 1
    iget-object p0, p0, Lqu1;->Y:Lpd0;

    .line 2
    .line 3
    invoke-interface {p0, p1, p2, p3, p4}, Lpd0;->v(JLjava/lang/Runnable;Lg70;)Lpg0;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final z(JLzw;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lqu1;->Y:Lpd0;

    .line 2
    .line 3
    invoke-interface {p0, p1, p2, p3}, Lpd0;->z(JLzw;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method
