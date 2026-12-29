.class public final Lcom/dsh/mobile/SystemBackModule$buildCallback$1;
.super Luy1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/SystemBackModule;->buildCallback()Luy1;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/SystemBackModule;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/SystemBackModule;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/SystemBackModule$buildCallback$1;->this$0:Lcom/dsh/mobile/SystemBackModule;

    .line 2
    .line 3
    const/4 p1, 0x0

    .line 4
    invoke-direct {p0, p1}, Luy1;-><init>(Z)V

    .line 5
    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public handleOnBackCancelled()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/SystemBackModule$buildCallback$1;->this$0:Lcom/dsh/mobile/SystemBackModule;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-static {v0, v1}, Lcom/dsh/mobile/SystemBackModule;->access$setGestureActive$p(Lcom/dsh/mobile/SystemBackModule;Z)V

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lcom/dsh/mobile/SystemBackModule$buildCallback$1;->this$0:Lcom/dsh/mobile/SystemBackModule;

    .line 8
    .line 9
    const-string v0, "cancelled"

    .line 10
    .line 11
    const/4 v2, 0x0

    .line 12
    invoke-static {p0, v0, v2, v1}, Lcom/dsh/mobile/SystemBackModule;->access$emit(Lcom/dsh/mobile/SystemBackModule;Ljava/lang/String;FI)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public handleOnBackPressed()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/SystemBackModule$buildCallback$1;->this$0:Lcom/dsh/mobile/SystemBackModule;

    .line 2
    .line 3
    invoke-static {v0}, Lcom/dsh/mobile/SystemBackModule;->access$getGestureActive$p(Lcom/dsh/mobile/SystemBackModule;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    iget-object v1, p0, Lcom/dsh/mobile/SystemBackModule$buildCallback$1;->this$0:Lcom/dsh/mobile/SystemBackModule;

    .line 8
    .line 9
    const/4 v2, 0x0

    .line 10
    invoke-static {v1, v2}, Lcom/dsh/mobile/SystemBackModule;->access$setGestureActive$p(Lcom/dsh/mobile/SystemBackModule;Z)V

    .line 11
    .line 12
    .line 13
    iget-object p0, p0, Lcom/dsh/mobile/SystemBackModule$buildCallback$1;->this$0:Lcom/dsh/mobile/SystemBackModule;

    .line 14
    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    const-string v0, "committed"

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    const-string v0, "pressed"

    .line 21
    .line 22
    :goto_0
    const/high16 v1, 0x3f800000    # 1.0f

    .line 23
    .line 24
    invoke-static {p0, v0, v1, v2}, Lcom/dsh/mobile/SystemBackModule;->access$emit(Lcom/dsh/mobile/SystemBackModule;Ljava/lang/String;FI)V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public handleOnBackProgressed(Lkg;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/dsh/mobile/SystemBackModule$buildCallback$1;->this$0:Lcom/dsh/mobile/SystemBackModule;

    .line 5
    .line 6
    iget v0, p1, Lkg;->c:F

    .line 7
    .line 8
    iget p1, p1, Lkg;->d:I

    .line 9
    .line 10
    const-string v1, "progressed"

    .line 11
    .line 12
    invoke-static {p0, v1, v0, p1}, Lcom/dsh/mobile/SystemBackModule;->access$emit(Lcom/dsh/mobile/SystemBackModule;Ljava/lang/String;FI)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public handleOnBackStarted(Lkg;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/SystemBackModule$buildCallback$1;->this$0:Lcom/dsh/mobile/SystemBackModule;

    .line 5
    .line 6
    const/4 v1, 0x1

    .line 7
    invoke-static {v0, v1}, Lcom/dsh/mobile/SystemBackModule;->access$setGestureActive$p(Lcom/dsh/mobile/SystemBackModule;Z)V

    .line 8
    .line 9
    .line 10
    iget-object p0, p0, Lcom/dsh/mobile/SystemBackModule$buildCallback$1;->this$0:Lcom/dsh/mobile/SystemBackModule;

    .line 11
    .line 12
    iget v0, p1, Lkg;->c:F

    .line 13
    .line 14
    iget p1, p1, Lkg;->d:I

    .line 15
    .line 16
    const-string v1, "started"

    .line 17
    .line 18
    invoke-static {p0, v1, v0, p1}, Lcom/dsh/mobile/SystemBackModule;->access$emit(Lcom/dsh/mobile/SystemBackModule;Ljava/lang/String;FI)V

    .line 19
    .line 20
    .line 21
    return-void
.end method
