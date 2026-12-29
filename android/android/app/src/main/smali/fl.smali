.class public final synthetic Lfl;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function3;


# instance fields
.field public final synthetic W:Ljava/lang/Object;

.field public final synthetic X:Lkl;

.field public final synthetic Y:Lkj2;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Lkl;Lkj2;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lfl;->W:Ljava/lang/Object;

    .line 5
    .line 6
    iput-object p2, p0, Lfl;->X:Lkl;

    .line 7
    .line 8
    iput-object p3, p0, Lfl;->Y:Lkj2;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Ljava/lang/Throwable;

    .line 2
    .line 3
    check-cast p3, Lg70;

    .line 4
    .line 5
    sget-object p1, Lml;->l:Lou0;

    .line 6
    .line 7
    iget-object p2, p0, Lfl;->W:Ljava/lang/Object;

    .line 8
    .line 9
    if-eq p2, p1, :cond_0

    .line 10
    .line 11
    iget-object p1, p0, Lfl;->X:Lkl;

    .line 12
    .line 13
    iget-object p1, p1, Lkl;->X:Lkotlin/jvm/functions/Function1;

    .line 14
    .line 15
    iget-object p0, p0, Lfl;->Y:Lkj2;

    .line 16
    .line 17
    iget-object p0, p0, Lkj2;->W:Lg70;

    .line 18
    .line 19
    invoke-static {p1, p2, p0}, Lwu3;->a(Lkotlin/jvm/functions/Function1;Ljava/lang/Object;Lg70;)V

    .line 20
    .line 21
    .line 22
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 23
    .line 24
    return-object p0
.end method
