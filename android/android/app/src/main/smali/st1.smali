.class public final synthetic Lst1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:Ltc1;

.field public final synthetic X:Z


# direct methods
.method public synthetic constructor <init>(Ltc1;Z)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lst1;->W:Ltc1;

    .line 5
    .line 6
    iput-boolean p2, p0, Lst1;->X:Z

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    iget-boolean v0, p0, Lst1;->X:Z

    .line 2
    .line 3
    check-cast p1, Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 4
    .line 5
    iget-object p0, p0, Lst1;->W:Ltc1;

    .line 6
    .line 7
    invoke-static {p0, v0, p1}, Lcom/facebook/react/views/imagehelper/MultiSourceHelper;->a(Ltc1;ZLcom/facebook/react/views/imagehelper/ImageSource;)Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method
