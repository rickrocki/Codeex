.class public final synthetic Luv2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:Lcom/dsh/mobile/TaskKeepAliveService;

.field public final synthetic X:I

.field public final synthetic Y:Landroid/content/Intent;


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/TaskKeepAliveService;ILandroid/content/Intent;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Luv2;->W:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 5
    .line 6
    iput p2, p0, Luv2;->X:I

    .line 7
    .line 8
    iput-object p3, p0, Luv2;->Y:Landroid/content/Intent;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    check-cast p1, Ljava/lang/Boolean;

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 4
    .line 5
    .line 6
    move-result p1

    .line 7
    iget-object v0, p0, Luv2;->W:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 8
    .line 9
    iget v1, p0, Luv2;->X:I

    .line 10
    .line 11
    iget-object p0, p0, Luv2;->Y:Landroid/content/Intent;

    .line 12
    .line 13
    invoke-static {v0, v1, p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->x(Lcom/dsh/mobile/TaskKeepAliveService;ILandroid/content/Intent;Z)Ln13;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method
