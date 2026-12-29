.class public final Lh70;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lf70;


# instance fields
.field public final W:Lkotlin/jvm/functions/Function1;

.field public final X:Lf70;


# direct methods
.method public constructor <init>(Lf70;Lkotlin/jvm/functions/Function1;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p2, p0, Lh70;->W:Lkotlin/jvm/functions/Function1;

    .line 8
    .line 9
    instance-of p2, p1, Lh70;

    .line 10
    .line 11
    if-eqz p2, :cond_0

    .line 12
    .line 13
    check-cast p1, Lh70;

    .line 14
    .line 15
    iget-object p1, p1, Lh70;->X:Lf70;

    .line 16
    .line 17
    :cond_0
    iput-object p1, p0, Lh70;->X:Lf70;

    .line 18
    .line 19
    return-void
.end method
