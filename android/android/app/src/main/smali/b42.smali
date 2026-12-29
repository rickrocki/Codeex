.class public final Lb42;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lr90;


# instance fields
.field public final a:Lr90;


# direct methods
.method public constructor <init>(Lr90;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lb42;->a:Lr90;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final a(Lkotlin/jvm/functions/Function2;Lht2;)Ljava/lang/Object;
    .locals 3

    .line 1
    new-instance v0, La42;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x0

    .line 5
    invoke-direct {v0, p1, v1, v2}, La42;-><init>(Lkotlin/jvm/functions/Function2;Lq60;B)V

    .line 6
    .line 7
    .line 8
    iget-object p0, p0, Lb42;->a:Lr90;

    .line 9
    .line 10
    invoke-interface {p0, v0, p2}, Lr90;->a(Lkotlin/jvm/functions/Function2;Lht2;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method

.method public final getData()Lit0;
    .locals 0

    .line 1
    iget-object p0, p0, Lb42;->a:Lr90;

    .line 2
    .line 3
    invoke-interface {p0}, Lr90;->getData()Lit0;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method
