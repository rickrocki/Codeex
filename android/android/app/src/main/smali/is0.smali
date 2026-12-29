.class public final Lis0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Luj2;


# instance fields
.field public final a:Luj2;

.field public final b:Z

.field public final c:Lkotlin/jvm/functions/Function1;


# direct methods
.method public constructor <init>(Luj2;ZLkotlin/jvm/functions/Function1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lis0;->a:Luj2;

    .line 5
    .line 6
    iput-boolean p2, p0, Lis0;->b:Z

    .line 7
    .line 8
    iput-object p3, p0, Lis0;->c:Lkotlin/jvm/functions/Function1;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final iterator()Ljava/util/Iterator;
    .locals 1

    .line 1
    new-instance v0, Lhs0;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lhs0;-><init>(Lis0;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method
